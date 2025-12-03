"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackingService = void 0;
exports.trackPurchase = trackPurchase;
exports.trackLead = trackLead;
exports.trackPageView = trackPageView;
exports.trackCustomEvent = trackCustomEvent;
exports.trackInitiateCheckout = trackInitiateCheckout;
const axios_1 = __importDefault(require("axios"));
const env_1 = __importDefault(require("../config/env"));
const logger_1 = __importDefault(require("../config/logger"));
/**
 * Hash email/phone for Facebook Conversions API
 */
function hashData(data) {
    const crypto = require("crypto");
    return crypto
        .createHash("sha256")
        .update(data.toLowerCase().trim())
        .digest("hex");
}
/**
 * Send event to Google Analytics 4 Measurement Protocol
 */
async function sendToGA4(event, clientId) {
    try {
        const measurementId = env_1.default.googleAnalytics.trackingId?.replace("G-", "");
        const apiSecret = process.env.GA4_API_SECRET;
        if (!measurementId || !apiSecret) {
            logger_1.default.warn("GA4 tracking not configured: Missing measurementId or apiSecret");
            return;
        }
        const url = `https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`;
        const payload = {
            client_id: clientId || "server-side-tracking",
            events: [event],
        };
        await axios_1.default.post(url, payload, {
            headers: {
                "Content-Type": "application/json",
            },
            timeout: 5000,
        });
        logger_1.default.info(`GA4 event tracked: ${event.name}`);
    }
    catch (error) {
        logger_1.default.error(`GA4 tracking error: ${error.message}`, error);
    }
}
/**
 * Send event to Facebook Conversions API
 */
async function sendToFacebook(event) {
    try {
        const pixelId = process.env.FB_PIXEL_ID || "859945109767590";
        const accessToken = process.env.FB_CONVERSIONS_API_ACCESS_TOKEN;
        if (!accessToken) {
            logger_1.default.warn("Facebook Conversions API not configured: Missing access token");
            return;
        }
        const url = `https://graph.facebook.com/v18.0/${pixelId}/events`;
        const payload = {
            data: [event],
            access_token: accessToken,
        };
        await axios_1.default.post(url, payload, {
            headers: {
                "Content-Type": "application/json",
            },
            timeout: 5000,
        });
        logger_1.default.info(`Facebook event tracked: ${event.eventName}`);
    }
    catch (error) {
        logger_1.default.error(`Facebook tracking error: ${error.message}`, error);
    }
}
/**
 * Track Purchase Event (Booking Complete)
 */
async function trackPurchase(params) {
    const { transactionId, value, currency, userId, userEmail, items, clientIp, userAgent, } = params;
    // GA4 Purchase Event
    const ga4Event = {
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
    const fbEvent = {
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
async function trackLead(params) {
    const { leadType, userId, userEmail, value, currency, clientIp, userAgent } = params;
    // GA4 Lead Event
    const ga4Event = {
        name: "generate_lead",
        params: {
            ...(value !== undefined && { value }),
            currency: currency || "USD",
            lead_type: leadType,
        },
    };
    await sendToGA4(ga4Event, userId);
    // Facebook Lead Event
    const fbEvent = {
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
async function trackPageView(params) {
    const { pagePath, pageTitle, userId, clientIp, userAgent } = params;
    // GA4 PageView Event
    const ga4Event = {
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
async function trackCustomEvent(params) {
    const { eventName, userId, userEmail, parameters, clientIp, userAgent } = params;
    // GA4 Custom Event
    const ga4Event = {
        name: eventName,
        params: parameters || {},
    };
    await sendToGA4(ga4Event, userId);
    // Facebook Custom Event
    const fbEvent = {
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
async function trackInitiateCheckout(params) {
    const { userId, userEmail, value, currency, items, clientIp, userAgent } = params;
    // GA4 InitiateCheckout Event
    const ga4Event = {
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
    const fbEvent = {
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
exports.trackingService = {
    trackPurchase,
    trackLead,
    trackPageView,
    trackCustomEvent,
    trackInitiateCheckout,
};
//# sourceMappingURL=tracking.js.map