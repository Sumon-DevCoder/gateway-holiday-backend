import axios from "axios";
import config from "../config/env";
import logger from "../config/logger";

/**
 * Server-Side Tracking Service
 *
 * This service handles server-side tracking for:
 * - Google Analytics 4 (GA4) Measurement Protocol
 * - Facebook Conversions API
 */

interface TrackingEvent {
  eventName: string;
  userId?: string;
  userEmail?: string;
  value?: number;
  currency?: string;
  parameters?: Record<string, any>;
}

interface GA4Event {
  name: string;
  params: {
    value?: number;
    currency?: string;
    transaction_id?: string;
    items?: Array<{
      item_id: string;
      item_name: string;
      price?: number;
      quantity?: number;
    }>;
    [key: string]: any;
  };
}

interface FacebookEvent {
  eventName: string;
  eventTime: number;
  userData: {
    em?: string[]; // Email (hashed)
    ph?: string[]; // Phone (hashed)
    external_id?: string[]; // User ID
    client_ip_address?: string;
    client_user_agent?: string;
  };
  customData?: {
    value?: number;
    currency?: string;
    content_ids?: string[];
    content_name?: string;
    content_type?: string;
    [key: string]: any;
  };
}

/**
 * Hash email/phone for Facebook Conversions API
 */
function hashData(data: string): string {
  const crypto = require("crypto");
  return crypto
    .createHash("sha256")
    .update(data.toLowerCase().trim())
    .digest("hex");
}

/**
 * Send event to Google Analytics 4 Measurement Protocol
 */
async function sendToGA4(event: GA4Event, clientId?: string): Promise<void> {
  try {
    const measurementId = config.googleAnalytics.trackingId?.replace("G-", "");
    const apiSecret = process.env.GA4_API_SECRET;

    if (!measurementId || !apiSecret) {
      logger.warn(
        "GA4 tracking not configured: Missing measurementId or apiSecret"
      );
      return;
    }

    const url = `https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`;

    const payload = {
      client_id: clientId || "server-side-tracking",
      events: [event],
    };

    await axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 5000,
    });

    logger.info(`GA4 event tracked: ${event.name}`);
  } catch (error: any) {
    logger.error(`GA4 tracking error: ${error.message}`, error);
  }
}

/**
 * Send event to Facebook Conversions API
 */
async function sendToFacebook(event: FacebookEvent): Promise<void> {
  try {
    const pixelId = process.env.FB_PIXEL_ID || "859945109767590";
    const accessToken = process.env.FB_CONVERSIONS_API_ACCESS_TOKEN;

    if (!accessToken) {
      logger.warn(
        "Facebook Conversions API not configured: Missing access token"
      );
      return;
    }

    const url = `https://graph.facebook.com/v18.0/${pixelId}/events`;

    const payload = {
      data: [event],
      access_token: accessToken,
    };

    await axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 5000,
    });

    logger.info(`Facebook event tracked: ${event.eventName}`);
  } catch (error: any) {
    logger.error(`Facebook tracking error: ${error.message}`, error);
  }
}

/**
 * Track Purchase Event (Booking Complete)
 */
export async function trackPurchase(params: {
  transactionId: string;
  value: number;
  currency: string;
  userId?: string;
  userEmail?: string;
  items?: Array<{
    id: string;
    name: string;
    price?: number;
    quantity?: number;
  }>;
  clientIp?: string;
  userAgent?: string;
}): Promise<void> {
  const {
    transactionId,
    value,
    currency,
    userId,
    userEmail,
    items,
    clientIp,
    userAgent,
  } = params;

  // GA4 Purchase Event
  const ga4Event: GA4Event = {
    name: "purchase",
    params: {
      value,
      currency: currency || "USD",
      transaction_id: transactionId,
      ...(items &&
        items.length > 0 && {
          items: items.map((item) => ({
            item_id: item.id,
            item_name: item.name,
            ...(item.price !== undefined && { price: item.price }),
            quantity: item.quantity || 1,
          })),
        }),
    },
  };

  await sendToGA4(ga4Event, userId);

  // Facebook Purchase Event
  const fbEvent: FacebookEvent = {
    eventName: "Purchase",
    eventTime: Math.floor(Date.now() / 1000),
    userData: {
      ...(userEmail && { em: [hashData(userEmail)] }),
      ...(userId && { external_id: [userId] }),
      ...(clientIp && { client_ip_address: clientIp }),
      ...(userAgent && { client_user_agent: userAgent }),
    },
    customData: {
      value,
      currency: currency || "USD",
      ...(items &&
        items.length > 0 && { content_ids: items.map((item) => item.id) }),
      ...(items &&
        items.length > 0 && {
          content_name: items.map((item) => item.name).join(", "),
        }),
      content_type: "product",
    },
  };

  await sendToFacebook(fbEvent);
}

/**
 * Track Lead Event (Form Submission, Contact)
 */
export async function trackLead(params: {
  leadType: string;
  userId?: string;
  userEmail?: string;
  value?: number;
  currency?: string;
  clientIp?: string;
  userAgent?: string;
}): Promise<void> {
  const { leadType, userId, userEmail, value, currency, clientIp, userAgent } =
    params;

  // GA4 Lead Event
  const ga4Event: GA4Event = {
    name: "generate_lead",
    params: {
      ...(value !== undefined && { value }),
      currency: currency || "USD",
      lead_type: leadType,
    },
  };

  await sendToGA4(ga4Event, userId);

  // Facebook Lead Event
  const fbEvent: FacebookEvent = {
    eventName: "Lead",
    eventTime: Math.floor(Date.now() / 1000),
    userData: {
      ...(userEmail && { em: [hashData(userEmail)] }),
      ...(userId && { external_id: [userId] }),
      ...(clientIp && { client_ip_address: clientIp }),
      ...(userAgent && { client_user_agent: userAgent }),
    },
    customData: {
      content_name: leadType,
      ...(value !== undefined && { value }),
      currency: currency || "USD",
    },
  };

  await sendToFacebook(fbEvent);
}

/**
 * Track PageView Event
 */
export async function trackPageView(params: {
  pagePath: string;
  pageTitle?: string;
  userId?: string;
  clientIp?: string;
  userAgent?: string;
}): Promise<void> {
  const { pagePath, pageTitle, userId, clientIp, userAgent } = params;

  // GA4 PageView Event
  const ga4Event: GA4Event = {
    name: "page_view",
    params: {
      page_path: pagePath,
      page_title: pageTitle,
    },
  };

  await sendToGA4(ga4Event, userId);

  // Facebook PageView is usually tracked client-side
  // But we can track server-side if needed
}

/**
 * Track Custom Event
 */
export async function trackCustomEvent(params: {
  eventName: string;
  userId?: string;
  userEmail?: string;
  parameters?: Record<string, any>;
  clientIp?: string;
  userAgent?: string;
}): Promise<void> {
  const { eventName, userId, userEmail, parameters, clientIp, userAgent } =
    params;

  // GA4 Custom Event
  const ga4Event: GA4Event = {
    name: eventName,
    params: parameters || {},
  };

  await sendToGA4(ga4Event, userId);

  // Facebook Custom Event
  const fbEvent: FacebookEvent = {
    eventName,
    eventTime: Math.floor(Date.now() / 1000),
    userData: {
      ...(userEmail && { em: [hashData(userEmail)] }),
      ...(userId && { external_id: [userId] }),
      ...(clientIp && { client_ip_address: clientIp }),
      ...(userAgent && { client_user_agent: userAgent }),
    },
    ...(parameters && { customData: parameters }),
  };

  await sendToFacebook(fbEvent);
}

/**
 * Track InitiateCheckout Event
 */
export async function trackInitiateCheckout(params: {
  userId?: string;
  userEmail?: string;
  value: number;
  currency: string;
  items?: Array<{
    id: string;
    name: string;
    price?: number;
    quantity?: number;
  }>;
  clientIp?: string;
  userAgent?: string;
}): Promise<void> {
  const { userId, userEmail, value, currency, items, clientIp, userAgent } =
    params;

  // GA4 InitiateCheckout Event
  const ga4Event: GA4Event = {
    name: "begin_checkout",
    params: {
      value,
      currency: currency || "USD",
      ...(items &&
        items.length > 0 && {
          items: items.map((item) => ({
            item_id: item.id,
            item_name: item.name,
            ...(item.price !== undefined && { price: item.price }),
            quantity: item.quantity || 1,
          })),
        }),
    },
  };

  await sendToGA4(ga4Event, userId);

  // Facebook InitiateCheckout Event
  const fbEvent: FacebookEvent = {
    eventName: "InitiateCheckout",
    eventTime: Math.floor(Date.now() / 1000),
    userData: {
      ...(userEmail && { em: [hashData(userEmail)] }),
      ...(userId && { external_id: [userId] }),
      ...(clientIp && { client_ip_address: clientIp }),
      ...(userAgent && { client_user_agent: userAgent }),
    },
    customData: {
      value,
      currency: currency || "USD",
      ...(items &&
        items.length > 0 && { content_ids: items.map((item) => item.id) }),
      num_items: items?.length || 0,
    },
  };

  await sendToFacebook(fbEvent);
}

export const trackingService = {
  trackPurchase,
  trackLead,
  trackPageView,
  trackCustomEvent,
  trackInitiateCheckout,
};
