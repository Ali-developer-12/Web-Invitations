// Haveli Dusk — FINAL layered paper-theatre haveli wedding invitation.
// This is the approved final version, ported 1:1 from the preview:
// envelope body + flap are separate layers (flap hinges open, envelope
// slides down, golden "MashaAllah" glows in, Save the Date layers stagger
// in behind it). Page transitions are LAYERED, never a whole-page flip:
// outgoing characters/props/plaque leave first, garlands/lanterns next,
// the backdrop lingers last; the incoming page builds in depth order
// (backdrop -> floor/stage -> garlands/towers -> lanterns -> characters
// -> plaque -> live text -> Location button). Swipe back mid-flight
// reverses it. 50 transparent layers, idle sway/bob/clap/lantern flicker,
// pointer parallax, petals, generated music, call button, dots, RSVP.
// Design tokens: Crimson Text, burgundy #85050a, cream #f7efe2, gold
// rgb(176,138,62), green #15803d (see HaveliDusk.css).
// Performance: layers are resized to display size (max 860px) and WebP
// compressed; gate + Save the Date load eager/high-priority, Dholki is
// prefetched after the gate opens, later pages lazy-load as the guest
// approaches (next page only, low priority) and are decode()d before a
// transition starts, so there is no image pop-in. RSVP modal is lazy.
// Usage: <HaveliDusk onRsvp={(data) => {}} />  (optional config prop
// overrides CONFIG fields). Artwork: public/templates/wedding/haveli/.
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./HaveliDusk.css";

const RsvpModal = lazy(() => import("./HaveliRsvpModal.jsx"));

const CONFIG = {
  bride: "Maryam", groom: "Ali", city: "Lahore", weddingDate: "28 April 2027",
  email: "maryam.ali@example.com",
  contacts: [["Maryam's family", "+92 300 1234567"], ["Ali's family", "+92 321 7654321"]],
  events: [
    { id: "dholki", title: "Dholki", img: "/templates/wedding/haveli/dholki.webp", date: "Saturday, 24 April 2027", time: "7:00 PM onwards", addrLabel: "Address", addr: "Family Residence, DHA Phase 5, Lahore", maps: "DHA Phase 5 Lahore" },
    { id: "nikah", title: "Nikah", img: "/templates/wedding/haveli/nikah-scene.webp", date: "Sunday, 25 April 2027", time: "4:00 PM", addrLabel: "Venue", addr: "Jamia Masjid, Model Town, Lahore", maps: "Jamia Masjid Model Town Lahore" },
    { id: "mehndi", title: "Mehndi", img: "/templates/wedding/haveli/mehndi-scene.webp", btnGreen: true, date: "Monday, 26 April 2027", time: "7:30 PM onwards", addrLabel: "Venue", addr: "Haveli Courtyard, Walled City, Lahore", maps: "Delhi Gate Walled City Lahore" },
    { id: "barat", title: "Barat", img: "/templates/wedding/haveli/barat-scene.webp", date: "Wednesday, 28 April 2027", time: "7:00 PM", addrLabel: "Address", addr: "Grand Haveli Marquee, Gulberg, Lahore", maps: "Main Boulevard Gulberg Lahore" },
    { id: "walima", title: "Walima", img: "/templates/wedding/haveli/walima.webp", green: true, date: "Thursday, 29 April 2027", time: "7:30 PM onwards", addrLabel: "Address", addr: "Grand Haveli Marquee, Gulberg, Lahore", maps: "Main Boulevard Gulberg Lahore" },
  ],
};
const BASE = "/templates/wedding/haveli/";
const LAYER_BASE = BASE + "layers/";
const mapsUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const QR_D = "M0 0h7v1h-7zM9 0h3v1h-3zM16 0h2v1h-2zM19 0h4v1h-4zM28 0h1v1h-1zM30 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM13 1h1v1h-1zM15 1h2v1h-2zM18 1h1v1h-1zM20 1h2v1h-2zM25 1h3v1h-3zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h5v1h-5zM18 2h7v1h-7zM26 2h1v1h-1zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM13 3h2v1h-2zM16 3h4v1h-4zM22 3h5v1h-5zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM12 4h3v1h-3zM16 4h1v1h-1zM18 4h6v1h-6zM25 4h1v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h1v1h-1zM15 5h1v1h-1zM17 5h2v1h-2zM20 5h3v1h-3zM27 5h2v1h-2zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h7v1h-7zM8 7h2v1h-2zM12 7h2v1h-2zM16 7h1v1h-1zM18 7h2v1h-2zM21 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM0 8h1v1h-1zM2 8h5v1h-5zM11 8h1v1h-1zM13 8h5v1h-5zM22 8h5v1h-5zM30 8h5v1h-5zM0 9h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM9 9h1v1h-1zM11 9h2v1h-2zM15 9h1v1h-1zM17 9h5v1h-5zM23 9h3v1h-3zM28 9h1v1h-1zM31 9h1v1h-1zM35 9h1v1h-1zM2 10h3v1h-3zM6 10h3v1h-3zM10 10h3v1h-3zM15 10h3v1h-3zM21 10h1v1h-1zM24 10h1v1h-1zM26 10h6v1h-6zM35 10h2v1h-2zM0 11h2v1h-2zM3 11h1v1h-1zM5 11h1v1h-1zM7 11h3v1h-3zM11 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM21 11h1v1h-1zM29 11h1v1h-1zM31 11h2v1h-2zM36 11h1v1h-1zM4 12h5v1h-5zM15 12h1v1h-1zM17 12h3v1h-3zM22 12h6v1h-6zM29 12h4v1h-4zM34 12h3v1h-3zM1 13h1v1h-1zM3 13h1v1h-1zM8 13h1v1h-1zM12 13h3v1h-3zM19 13h2v1h-2zM22 13h2v1h-2zM28 13h2v1h-2zM31 13h1v1h-1zM1 14h4v1h-4zM6 14h4v1h-4zM12 14h1v1h-1zM14 14h3v1h-3zM22 14h1v1h-1zM26 14h3v1h-3zM31 14h3v1h-3zM35 14h2v1h-2zM0 15h4v1h-4zM9 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM19 15h1v1h-1zM21 15h3v1h-3zM28 15h5v1h-5zM35 15h2v1h-2zM1 16h1v1h-1zM6 16h1v1h-1zM9 16h2v1h-2zM12 16h1v1h-1zM14 16h2v1h-2zM18 16h1v1h-1zM22 16h4v1h-4zM28 16h3v1h-3zM32 16h1v1h-1zM34 16h3v1h-3zM0 17h3v1h-3zM8 17h1v1h-1zM11 17h1v1h-1zM13 17h11v1h-11zM28 17h1v1h-1zM31 17h1v1h-1zM33 17h1v1h-1zM35 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM4 18h8v1h-8zM13 18h2v1h-2zM17 18h1v1h-1zM20 18h1v1h-1zM26 18h6v1h-6zM33 18h4v1h-4zM1 19h1v1h-1zM3 19h2v1h-2zM7 19h1v1h-1zM10 19h2v1h-2zM16 19h1v1h-1zM21 19h2v1h-2zM26 19h2v1h-2zM29 19h1v1h-1zM36 19h1v1h-1zM0 20h2v1h-2zM3 20h1v1h-1zM6 20h2v1h-2zM10 20h2v1h-2zM16 20h2v1h-2zM20 20h1v1h-1zM24 20h2v1h-2zM27 20h1v1h-1zM29 20h2v1h-2zM32 20h1v1h-1zM34 20h1v1h-1zM0 21h1v1h-1zM4 21h2v1h-2zM8 21h1v1h-1zM12 21h2v1h-2zM17 21h5v1h-5zM23 21h3v1h-3zM28 21h2v1h-2zM33 21h1v1h-1zM35 21h1v1h-1zM0 22h4v1h-4zM5 22h3v1h-3zM9 22h1v1h-1zM12 22h1v1h-1zM15 22h3v1h-3zM20 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM27 22h2v1h-2zM30 22h4v1h-4zM35 22h2v1h-2zM2 23h2v1h-2zM5 23h1v1h-1zM8 23h4v1h-4zM13 23h1v1h-1zM15 23h4v1h-4zM21 23h2v1h-2zM26 23h1v1h-1zM28 23h5v1h-5zM35 23h2v1h-2zM0 24h3v1h-3zM5 24h3v1h-3zM9 24h1v1h-1zM13 24h2v1h-2zM16 24h1v1h-1zM22 24h3v1h-3zM26 24h2v1h-2zM30 24h1v1h-1zM32 24h1v1h-1zM34 24h1v1h-1zM36 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM4 25h2v1h-2zM7 25h2v1h-2zM12 25h1v1h-1zM15 25h1v1h-1zM18 25h3v1h-3zM23 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM31 25h1v1h-1zM33 25h2v1h-2zM0 26h1v1h-1zM2 26h1v1h-1zM5 26h5v1h-5zM12 26h1v1h-1zM14 26h3v1h-3zM18 26h1v1h-1zM22 26h1v1h-1zM24 26h7v1h-7zM32 26h1v1h-1zM35 26h2v1h-2zM0 27h1v1h-1zM2 27h4v1h-4zM8 27h6v1h-6zM15 27h1v1h-1zM20 27h3v1h-3zM27 27h3v1h-3zM32 27h2v1h-2zM0 28h1v1h-1zM2 28h1v1h-1zM5 28h2v1h-2zM9 28h2v1h-2zM13 28h1v1h-1zM15 28h3v1h-3zM19 28h1v1h-1zM22 28h1v1h-1zM24 28h3v1h-3zM28 28h5v1h-5zM34 28h2v1h-2zM8 29h2v1h-2zM11 29h2v1h-2zM14 29h1v1h-1zM19 29h2v1h-2zM22 29h2v1h-2zM25 29h1v1h-1zM27 29h2v1h-2zM32 29h2v1h-2zM35 29h1v1h-1zM0 30h7v1h-7zM9 30h1v1h-1zM11 30h1v1h-1zM13 30h1v1h-1zM15 30h2v1h-2zM18 30h1v1h-1zM20 30h1v1h-1zM22 30h1v1h-1zM26 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h3v1h-3zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM10 31h4v1h-4zM15 31h1v1h-1zM20 31h2v1h-2zM23 31h1v1h-1zM26 31h1v1h-1zM28 31h1v1h-1zM32 31h2v1h-2zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM8 32h7v1h-7zM18 32h1v1h-1zM23 32h10v1h-10zM34 32h3v1h-3zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM14 33h3v1h-3zM20 33h2v1h-2zM23 33h1v1h-1zM27 33h2v1h-2zM30 33h1v1h-1zM32 33h1v1h-1zM34 33h1v1h-1zM36 33h1v1h-1zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h3v1h-3zM18 34h1v1h-1zM20 34h1v1h-1zM25 34h1v1h-1zM28 34h1v1h-1zM35 34h2v1h-2zM0 35h1v1h-1zM6 35h1v1h-1zM9 35h4v1h-4zM14 35h1v1h-1zM16 35h1v1h-1zM18 35h2v1h-2zM21 35h3v1h-3zM26 35h2v1h-2zM32 35h1v1h-1zM36 35h1v1h-1zM0 36h7v1h-7zM8 36h1v1h-1zM11 36h1v1h-1zM13 36h2v1h-2zM17 36h1v1h-1zM19 36h1v1h-1zM22 36h5v1h-5zM29 36h1v1h-1zM32 36h2v1h-2zM35 36h2v1h-2z";

/* Scene composition exactly as approved: layer name, position, idle-motion
   class and depth (depth drives transition bands + pointer parallax). */
const SCENES = {
  save: [{"t": "art", "src": "layers/behind.webp", "soft": true}, {"n": "floor", "s": {"left": "0", "bottom": "0", "width": "100%", "height": "36%", "objectFit": "cover", "zIndex": 1}, "c": "", "d": 0.15}, {"n": "stage-set", "s": {"left": "-7%", "top": "1%", "width": "114%", "zIndex": 2}, "c": "", "d": 0.3}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d3", "d": 0.9}, {"n": "floral-swag", "s": {"left": "14%", "top": "15.5%", "width": "72%", "zIndex": 4}, "c": "sway d2", "d": 0.6}, {"t": "saveTitle"}, {"n": "draped-bouquet", "s": {"left": "-4%", "bottom": "13%", "width": "30%", "zIndex": 7}, "c": "sway d1", "d": 0.8}, {"n": "draped-bouquet", "s": {"right": "-4%", "bottom": "13%", "width": "30%", "zIndex": 7}, "c": "sway flip-x d3", "d": 0.8}, {"n": "bride", "s": {"left": "-2%", "bottom": "17%", "width": "62%", "zIndex": 5}, "c": "bob", "d": 1.1}, {"n": "groom", "s": {"right": "6%", "bottom": "17%", "width": "31%", "zIndex": 5}, "c": "bob d2", "d": 1.1}, {"n": "floor-lantern", "s": {"left": "0", "bottom": "14.5%", "width": "16%", "zIndex": 8}, "c": "flicker", "d": 1.4}, {"n": "floor-lantern", "s": {"right": "0", "bottom": "14.5%", "width": "16%", "zIndex": 8}, "c": "flicker flip-x d2", "d": 1.4}, {"t": "namePlaque"}],
  thank: [{"t": "art", "src": "thankyou.webp", "soft": false}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d3", "d": 0.9}, {"n": "rose-corner", "s": {"left": "-11%", "top": "-5%", "width": "37%", "zIndex": 6}, "c": "sway", "d": 0.7}, {"n": "rose-corner", "s": {"right": "-11%", "top": "-5%", "width": "37%", "zIndex": 6}, "c": "sway flip-x d2", "d": 0.7}, {"t": "thanksPlaque"}, {"n": "draped-bouquet", "s": {"left": "-4%", "bottom": "8%", "width": "34%", "zIndex": 7}, "c": "sway d1", "d": 1.0}, {"n": "lantern-pair", "s": {"right": "-2%", "bottom": "6%", "width": "37%", "zIndex": 7}, "c": "flicker", "d": 1.2}, {"t": "rsvp"}],
  dholki: [{"t": "art", "event": true}, {"n": "dholki-backboard", "s": {"left": "9%", "top": "0", "width": "82%", "zIndex": 2}, "c": "", "d": 0.25}, {"n": "domed-tower", "s": {"left": "-7%", "top": "17%", "width": "36%", "zIndex": 3}, "c": "", "d": 0.4}, {"n": "domed-tower", "s": {"right": "-7%", "top": "17%", "width": "36%", "zIndex": 3}, "c": "flip-x", "d": 0.4}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 4}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 4}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 7}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 7}, "c": "sway flicker d3", "d": 0.9}, {"n": "banana-plant", "s": {"left": "-9%", "bottom": "23%", "width": "44%", "zIndex": 4}, "c": "sway d1", "d": 0.6}, {"n": "banana-plant", "s": {"right": "-9%", "bottom": "23%", "width": "44%", "zIndex": 4}, "c": "sway flip-x d3", "d": 0.6}, {"n": "draped-bouquet", "s": {"left": "-3%", "top": "34%", "width": "27%", "zIndex": 5}, "c": "sway d2", "d": 0.7}, {"n": "draped-bouquet", "s": {"right": "-3%", "top": "34%", "width": "27%", "zIndex": 5}, "c": "sway flip-x", "d": 0.7}, {"n": "floral-swag", "s": {"left": "8%", "top": "32.5%", "width": "84%", "zIndex": 4}, "c": "sway", "d": 0.55}, {"n": "hanging-lantern", "s": {"left": "43%", "top": "29%", "width": "14%", "zIndex": 5}, "c": "sway flicker d1", "d": 0.8}, {"t": "plaque"}, {"n": "older-woman", "s": {"left": "-3%", "bottom": "9%", "width": "45%", "zIndex": 6}, "c": "clap", "d": 1.0}, {"n": "right-woman", "s": {"right": "-5%", "bottom": "7%", "width": "43%", "zIndex": 6}, "c": "clap d2", "d": 1.0}, {"n": "dholki-bride", "s": {"right": "9%", "bottom": "19%", "width": "57%", "zIndex": 6}, "c": "bob", "d": 1.1}, {"n": "left-girl", "s": {"left": "23%", "bottom": "3.5%", "width": "37%", "zIndex": 7}, "c": "clap d1", "d": 1.2}, {"n": "floral-drum-base", "s": {"right": "13%", "bottom": "1.2%", "width": "67%", "zIndex": 7}, "c": "", "d": 1.2}, {"n": "dholki-drum", "s": {"right": "21%", "bottom": "6%", "width": "53%", "zIndex": 8}, "c": "bob d3", "d": 1.3}, {"n": "burgundy-bolster", "s": {"left": "1%", "bottom": ".6%", "width": "47%", "zIndex": 8}, "c": "", "d": 1.3}, {"n": "mustard-cushion", "s": {"right": "1%", "bottom": "0", "width": "29%", "zIndex": 9}, "c": "", "d": 1.4}, {"n": "brass-urn", "s": {"left": "39%", "bottom": "1.5%", "width": "13%", "zIndex": 9}, "c": "flicker", "d": 1.4}, {"n": "floor-lantern", "s": {"left": "0", "bottom": "15%", "width": "16%", "zIndex": 9}, "c": "flicker d1", "d": 1.4}],
  nikah: [{"t": "art", "event": true}, {"n": "floral-arch", "s": {"left": "3%", "top": "0", "width": "94%", "zIndex": 2}, "c": "", "d": 0.25}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d3", "d": 0.9}, {"n": "floral-swag", "s": {"left": "8%", "top": "31%", "width": "84%", "zIndex": 4}, "c": "sway d1", "d": 0.55}, {"n": "draped-bouquet", "s": {"left": "33%", "top": "37%", "width": "34%", "zIndex": 4}, "c": "sway d3", "d": 0.65}, {"t": "plaque"}, {"n": "floor-cushions", "s": {"left": "-2%", "bottom": "10.5%", "width": "56%", "zIndex": 4}, "c": "", "d": 0.7}, {"n": "nikah-guests", "s": {"left": "-7%", "bottom": "17%", "width": "49%", "zIndex": 5}, "c": "bob d2", "d": 0.9}, {"n": "imam", "s": {"right": "-6%", "bottom": "16.5%", "width": "45%", "zIndex": 5}, "c": "bob", "d": 0.9}, {"n": "nikah-bride", "s": {"left": "19%", "bottom": "17.5%", "width": "53%", "zIndex": 6}, "c": "bob d1", "d": 1.1}, {"n": "nikah-groom", "s": {"right": "17%", "bottom": "17.5%", "width": "49%", "zIndex": 6}, "c": "bob d3", "d": 1.1}, {"n": "lantern-pair", "s": {"right": "-1%", "bottom": "11.5%", "width": "31%", "zIndex": 7}, "c": "flicker", "d": 1.3}, {"n": "floor-lantern", "s": {"left": "0", "bottom": "12%", "width": "15%", "zIndex": 7}, "c": "flicker d2", "d": 1.3}, {"t": "mapcard"}],
  mehndi: [{"t": "art", "event": true}, {"n": "green-drapes", "s": {"left": "-4%", "top": "0", "width": "108%", "zIndex": 2}, "c": "sway", "d": 0.3}, {"n": "floral-swag", "s": {"left": "6%", "top": "31%", "width": "88%", "zIndex": 3}, "c": "sway d2", "d": 0.5}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 4}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 4}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 7}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 7}, "c": "sway flicker d3", "d": 0.9}, {"t": "plaque"}, {"n": "mehndi-dancers", "s": {"left": "-5%", "bottom": "25%", "width": "59%", "zIndex": 4}, "c": "bob", "d": 0.8}, {"n": "mehndi-dancers", "s": {"right": "-5%", "bottom": "25%", "width": "59%", "zIndex": 4}, "c": "bob flip-x d2", "d": 0.8}, {"n": "floor-cushions", "s": {"right": "-2%", "bottom": "0", "width": "53%", "zIndex": 5}, "c": "", "d": 1.0}, {"n": "mehndi-bride", "s": {"left": "-2%", "bottom": "6%", "width": "57%", "zIndex": 6}, "c": "bob d1", "d": 1.1}, {"n": "mehndi-groom", "s": {"right": "15%", "bottom": "6%", "width": "51%", "zIndex": 6}, "c": "bob d3", "d": 1.1}, {"n": "mehndi-drummer", "s": {"right": "-7%", "bottom": "8%", "width": "39%", "zIndex": 7}, "c": "clap", "d": 1.2}, {"n": "henna-tray", "s": {"left": "27%", "bottom": ".8%", "width": "45%", "zIndex": 9}, "c": "flicker", "d": 1.4}, {"n": "floor-lantern", "s": {"left": "0", "bottom": "2%", "width": "16%", "zIndex": 9}, "c": "flicker d1", "d": 1.4}],
  barat: [{"t": "art", "event": true}, {"n": "stage-set", "s": {"left": "-7%", "top": "0", "width": "114%", "zIndex": 2}, "c": "", "d": 0.25}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d3", "d": 0.9}, {"n": "floral-swag", "s": {"left": "10%", "top": "30%", "width": "80%", "zIndex": 3}, "c": "sway d2", "d": 0.5}, {"t": "plaque"}, {"n": "barat-guests", "s": {"left": "0", "bottom": "31%", "width": "63%", "zIndex": 4}, "c": "bob", "d": 0.8}, {"n": "barat-guests", "s": {"right": "0", "bottom": "31%", "width": "63%", "zIndex": 4}, "c": "bob flip-x d2", "d": 0.8}, {"n": "barat-couple", "s": {"left": "29%", "bottom": "25%", "width": "42%", "zIndex": 5}, "c": "bob d1", "d": 1.0}, {"n": "barat-drummer", "s": {"left": "-5%", "bottom": "11%", "width": "39%", "zIndex": 7}, "c": "clap", "d": 1.2}, {"n": "barat-car", "s": {"left": "-6%", "bottom": "3.5%", "width": "112%", "zIndex": 8}, "c": "drift", "d": 1.3}, {"n": "petal-basket", "s": {"right": "-1%", "bottom": "0", "width": "35%", "zIndex": 9}, "c": "", "d": 1.4}, {"n": "floor-lantern", "s": {"left": "0", "bottom": "1%", "width": "15%", "zIndex": 9}, "c": "flicker d2", "d": 1.4}],
  walima: [{"t": "art", "event": true}, {"n": "floral-arch", "s": {"left": "3%", "top": "0", "width": "94%", "zIndex": 2}, "c": "", "d": 0.25}, {"n": "colorful-garland", "s": {"left": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway", "d": 0.5}, {"n": "colorful-garland", "s": {"right": "-2%", "top": "0", "width": "17%", "zIndex": 3}, "c": "sway flip-x d2", "d": 0.5}, {"n": "hanging-lantern", "s": {"left": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d1", "d": 0.9}, {"n": "hanging-lantern", "s": {"right": "7%", "top": "0", "width": "12%", "zIndex": 6}, "c": "sway flicker d3", "d": 0.9}, {"n": "floral-swag", "s": {"left": "8%", "top": "31%", "width": "84%", "zIndex": 4}, "c": "sway", "d": 0.55}, {"t": "plaque"}, {"n": "rose-corner", "s": {"left": "-5%", "top": "30%", "width": "42%", "zIndex": 4}, "c": "sway d1", "d": 0.6}, {"n": "rose-corner", "s": {"right": "-5%", "top": "30%", "width": "42%", "zIndex": 4}, "c": "sway flip-x d3", "d": 0.6}, {"n": "walima-sofa", "s": {"left": "4%", "bottom": "14.5%", "width": "92%", "zIndex": 4}, "c": "", "d": 0.8}, {"n": "walima-couple", "s": {"left": "13%", "bottom": "17%", "width": "74%", "zIndex": 6}, "c": "bob", "d": 1.1}, {"n": "fountain", "s": {"left": "27%", "bottom": ".8%", "width": "46%", "zIndex": 9}, "c": "flicker", "d": 1.4}, {"n": "lantern-pair", "s": {"left": "-2%", "bottom": "1.5%", "width": "32%", "zIndex": 8}, "c": "flicker d1", "d": 1.3}, {"n": "lantern-pair", "s": {"right": "-2%", "bottom": "1.5%", "width": "32%", "zIndex": 8}, "c": "flicker flip-x d3", "d": 1.3}]
};

const CalIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>);
const ClockIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
const PinIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>);

function Plaque({ e, loadProps }) {
  return (
    <div className="plaque2 anim">
      <img className="layer plaque-img" src={LAYER_BASE + "details-plaque.webp"} alt="" decoding="async" {...loadProps} />
      <div className={"plaque-text" + (e.green ? " green" : "") + (e.btnGreen ? " btn-green" : "")}>
        <h2 className="script">{e.title}</h2><div className="orn">✦</div>
        <div className="rows">
          <div className="r"><CalIcon /><span><small>Date:</small><b>{e.date}</b></span></div>
          <div className="r"><ClockIcon /><span><small>Time:</small><b>{e.time}</b></span></div>
          <div className="r"><PinIcon /><span><small>{e.addrLabel}:</small><b>{e.addr}</b></span></div>
        </div>
        <a className="loc" target="_blank" rel="noopener" href={mapsUrl(e.maps)}><PinIcon />Location</a>
      </div>
    </div>
  );
}
function MapCard({ e }) {
  return (<>
    <a className="mapcard anim" target="_blank" rel="noopener" href={mapsUrl(e.maps)} aria-label="Open Nikah directions in Google Maps">
      <span className="map">
        <svg viewBox="0 0 200 110" preserveAspectRatio="none"><rect width="200" height="110" fill="#EFE6CC" /><g stroke="#D8C491" strokeWidth="7" fill="none"><path d="M0 78 C60 70 120 84 200 62" /><path d="M38 110 C52 70 48 34 66 0" /><path d="M128 110 C120 66 140 30 132 0" /><path d="M0 30 C70 40 140 24 200 36" /></g><g fill="#9DB98A"><circle cx="24" cy="52" r="9" /><circle cx="92" cy="92" r="11" /><circle cx="168" cy="88" r="9" /><circle cx="176" cy="18" r="8" /><circle cx="96" cy="16" r="7" /></g><g fill="#C9A86A"><rect x="76" y="44" width="15" height="11" rx="2" /><rect x="150" y="44" width="13" height="10" rx="2" /><rect x="18" y="88" width="14" height="10" rx="2" /></g></svg>
        <span className="mt">Location Map</span><span className="pin"><PinIcon /></span><span className="mv">{e.addr}</span>
      </span>
      <span className="qrbox">
        <svg viewBox="-2 -2 41 41" role="img" aria-label="QR code for Nikah directions"><rect x="-2" y="-2" width="41" height="41" fill="#FFF8EA" /><path d={QR_D} fill="#4A0812" /></svg>
        <span>Scan for<br />Directions</span>
      </span>
    </a>
    <div className="arrive">Please arrive 15 minutes early</div>
  </>);
}

/* ===== layered paper-theatre transition engine (same as preview) ===== */
function bands(page) {
  const kids = [...page.children];
  const layers = kids.filter((el) => el.classList.contains("layer"));
  const dep = (el) => parseFloat(el.dataset.depth || 0);
  const text = [...page.querySelectorAll(".plaque-text > *, .name-text > *, .thanks-text > *, .rsvp-pill > *, .mapcard > *")]
    .filter((el) => !el.classList.contains("loc"));
  const arrive = page.querySelector(".arrive"); if (arrive) text.push(arrive);
  return {
    backdrop: page.querySelector(":scope > .art"),
    low: layers.filter((el) => dep(el) <= 0.35),
    mid: layers.filter((el) => dep(el) > 0.35 && dep(el) < 0.78),
    hang: layers.filter((el) => dep(el) >= 0.78 && dep(el) < 1),
    fg: layers.filter((el) => dep(el) >= 1),
    plaque: kids.filter((el) => el.classList.contains("anim")),
    text,
    buttons: [...page.querySelectorAll(".loc")],
    chrome: kids.filter((el) => el.classList.contains("hint") || el.classList.contains("credit")),
  };
}
const isCentered = (el) => ["plaque2", "name-plaque", "thanks2", "rsvp-pill", "arrive"].some((c) => el.classList.contains(c));
const baseScale = (el) => el.classList.contains("behind-soft") ? 1.08 : el.classList.contains("behind") ? 1.06 : 1;
function exitSteps(page, dir, at) {
  const b = bands(page), sf = dir > 0 ? "start" : "end", bs = b.backdrop ? baseScale(b.backdrop) : 1;
  const steps = [
    { els: b.plaque.concat(b.chrome), at, dur: .42, from: { y: 0, opacity: 1, scale: 1 }, to: { y: -66 * dir, opacity: 0, scale: .955 }, ease: "power2.in", staggerAmt: .08, staggerFrom: sf },
    { els: b.fg, at: at + .03, dur: .42, from: { y: 0, opacity: 1, scale: 1 }, to: { y: -72 * dir, opacity: 0, scale: .95 }, ease: "power2.in", staggerAmt: .14, staggerFrom: dir > 0 ? "end" : "start" },
    { els: b.hang, at: at + .08, dur: .42, from: { y: 0, opacity: 1, scale: 1, rotation: 0 }, to: { y: -54 * dir, opacity: 0, scale: .97, rotation: 5 * dir }, ease: "power2.in", staggerAmt: .08, staggerFrom: sf },
    { els: b.mid, at: at + .13, dur: .42, from: { y: 0, opacity: 1, scale: 1 }, to: { y: -46 * dir, opacity: 0, scale: .97 }, ease: "power2.in", staggerAmt: .1, staggerFrom: sf },
    { els: b.low, at: at + .24, dur: .44, from: { y: 0, opacity: 1, scale: 1 }, to: { y: -34 * dir, opacity: 0, scale: 1.03 }, ease: "power2.inOut", staggerAmt: .05, staggerFrom: sf },
  ];
  if (b.backdrop) steps.push({ els: [b.backdrop], at: at + .3, dur: .46, from: { y: 0, opacity: 1, scale: bs }, to: { y: -26 * dir, opacity: 0, scale: bs + .05 }, ease: "power2.inOut" });
  return steps;
}
function enterSteps(page, dir, at) {
  const b = bands(page), sf = dir > 0 ? "start" : "end", bs = b.backdrop ? baseScale(b.backdrop) : 1;
  const steps = [];
  if (b.backdrop) steps.push({ els: [b.backdrop], at, dur: .58, clear: true, from: { y: 26 * dir, opacity: 0, scale: bs + .09 }, to: { y: 0, opacity: 1, scale: bs }, ease: "power2.out" });
  steps.push(
    { els: b.low, at: at + .12, dur: .52, clear: true, from: { y: 70 * dir, opacity: 0, scale: .985 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "power3.out", staggerAmt: .1, staggerFrom: sf },
    { els: b.mid, at: at + .26, dur: .5, clear: true, from: { y: -58 * dir, opacity: 0, scale: .98 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "back.out(1.4)", staggerAmt: .14, staggerFrom: sf },
    { els: b.hang, at: at + .34, dur: .58, clear: true, from: { y: -98 * dir, opacity: 0, scale: .96, rotation: -7 * dir }, to: { y: 0, opacity: 1, scale: 1, rotation: 0 }, ease: "back.out(1.7)", staggerAmt: .1, staggerFrom: sf },
    { els: b.fg, at: at + .38, dur: .52, clear: true, from: { y: 94 * dir, opacity: 0, scale: .94 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "back.out(1.45)", staggerAmt: .16, staggerFrom: sf },
    { els: b.plaque, at: at + .5, dur: .5, clear: true, from: { y: -54 * dir, opacity: 0, scale: .92 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "back.out(1.6)", staggerAmt: .05, staggerFrom: sf },
    { els: b.text, at: at + .64, dur: .36, clear: true, from: { y: 16 * dir, opacity: 0, scale: 1 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "power3.out", staggerAmt: .12, staggerFrom: sf },
    { els: b.buttons, at: at + .78, dur: .4, clear: true, from: { y: 0, opacity: 0, scale: .55 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "back.out(2.2)" },
    { els: b.chrome, at: at + .8, dur: .35, clear: true, from: { y: 8 * dir, opacity: 0, scale: 1 }, to: { y: 0, opacity: 1, scale: 1 }, ease: "power2.out", staggerAmt: .05, staggerFrom: sf },
  );
  return steps;
}
function waEase(e) {
  if (e === "power2.in") return "cubic-bezier(.55,.06,.68,.19)";
  if (e === "power2.inOut") return "cubic-bezier(.65,0,.35,1)";
  if (e === "power2.out") return "cubic-bezier(.22,1,.36,1)";
  if (e === "power3.out") return "cubic-bezier(.16,1,.3,1)";
  const m = /back\.out\(([\d.]+)\)/.exec(e);
  if (m) return "cubic-bezier(.34," + (1 + (parseFloat(m[1]) - 1) * .55).toFixed(2) + ",.64,1)";
  return "ease";
}
function waFrame(el, v) {
  let t = (isCentered(el) ? "translateX(-50%) " : "") + "translateY(" + (v.y || 0) + "px)";
  if (v.rotation) t += " rotate(" + v.rotation + "deg)";
  t += " scale(" + (v.scale == null ? 1 : v.scale) + ")";
  return { transform: t, opacity: v.opacity == null ? 1 : v.opacity };
}
function runSteps(steps, onDone) {
  if (gsap) {
    const tl = gsap.timeline({ onComplete: onDone });
    steps.forEach((s) => {
      if (!s.els.length) return;
      const from = { ...s.from }, to = { ...s.to };
      const xp = (i, el) => isCentered(el) ? -50 : 0;
      from.xPercent = xp; to.xPercent = xp;
      to.duration = s.dur; to.ease = s.ease;
      if (s.clear) to.clearProps = "transform,opacity";
      if (s.staggerAmt) to.stagger = { amount: s.staggerAmt, from: s.staggerFrom || "start" };
      tl.fromTo(s.els, from, to, s.at);
    });
    return { tl, anims: null };
  }
  const anims = []; let maxEnd = 0;
  steps.forEach((s) => {
    const n = s.els.length; if (!n) return;
    s.els.forEach((el, i) => {
      const idx = s.staggerFrom === "end" ? (n - 1 - i) : i;
      const delay = (s.at + (n > 1 && s.staggerAmt ? s.staggerAmt * idx / (n - 1) : 0)) * 1000;
      anims.push(el.animate([waFrame(el, s.from), waFrame(el, s.to)],
        { duration: s.dur * 1000, delay, easing: waEase(s.ease), fill: "both" }));
      maxEnd = Math.max(maxEnd, delay + s.dur * 1000);
    });
  });
  const timer = setTimeout(onDone, maxEnd + 70);
  return { tl: null, anims, cancelTimer: () => clearTimeout(timer) };
}
function cleanupRun(run) {
  if (run && run.anims) run.anims.forEach((a) => { try { a.cancel() } catch (e) {} });
}

export default function HaveliDusk({ config, onRsvp } = {}) {
  const cfg = { ...CONFIG, ...(config || {}), events: (config && config.events) || CONFIG.events };
  const [opened, setOpened] = useState(false);
  const [curIdx, setCurIdx] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const phoneRef = useRef(null), deckRef = useRef(null), gateRef = useRef(null),
    flapRef = useRef(null), sealRef = useRef(null), gateTextRef = useRef(null),
    mashaRef = useRef(null), petalsRef = useRef(null);
  const curRef = useRef(0), openedRef = useRef(false), transRef = useRef(null),
    pendingRef = useRef(null), rsvpOpenRef = useRef(false);
  const reducedRef = useRef(typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const musicRef = useRef({ ac: null, master: null, timer: null, step: 0, wanted: false, token: 0 });
  const petalsRefState = useRef({ started: false, raf: 0 });

  const pagesData = [
    { key: "save", label: "Save the Date", items: SCENES.save, hint: true },
    ...cfg.events.map((e) => ({ key: e.id, label: e.title, items: SCENES[e.id], hint: e.id !== "nikah", event: e })),
    { key: "thank", label: "Thank You & RSVP", items: SCENES.thank, hint: false },
  ];
  const pageEls = () => [...deckRef.current.children];

  function settle() {
    pageEls().forEach((p, i) => {
      p.style.display = i === curRef.current ? "block" : "none";
      p.style.zIndex = i === curRef.current ? 10 : 1;
      p.setAttribute("aria-hidden", i === curRef.current ? "false" : "true");
      if (gsap) gsap.set(p.querySelectorAll(".layer,.anim,.art,.hint,.credit,.arrive,.plaque-text > *, .name-text > *, .thanks-text > *, .rsvp-pill > *, .mapcard > *, .loc"), { clearProps: "transform,opacity" });
    });
    deckRef.current.classList.remove("transitioning");
    setCurIdx(curRef.current);
  }
  function finishTrans() {
    const s = transRef.current; if (!s) return;
    clearTimeout(s.swapTimer);
    if (s.run && s.run.tl) { s.run.tl.progress(1); return; }
    if (s.run && s.run.anims) {
      s.run.cancelTimer();
      s.run.anims.forEach((a) => { try { a.finish() } catch (e) {} });
      if (transRef.current === s) { transRef.current = null; settle(); cleanupRun(s.run); }
      return;
    }
    if (s.anims) s.anims.forEach((a) => { try { a.finish() } catch (e) {} });
  }
  function reverseTrans() {
    const s = transRef.current; if (!s || s.reversing) return;
    if (s.reduced) { s.anims.forEach((a) => { try { a.cancel() } catch (e) {} }); transRef.current = null; curRef.current = s.from; settle(); return; }
    s.reversing = true; curRef.current = s.from; setCurIdx(s.from);
    clearTimeout(s.swapTimer);
    const pages = pageEls();
    pages[s.from].style.zIndex = 20; pages[s.to].style.zIndex = 10;
    if (s.run.tl) {
      s.run.tl.eventCallback("onReverseComplete", () => {
        if (transRef.current !== s) return; transRef.current = null; settle(); cleanupRun(s.run);
      });
      s.run.tl.reverse();
    } else {
      s.run.cancelTimer();
      s.run.anims.forEach((a) => { try { a.reverse() } catch (e) {} });
      Promise.all(s.run.anims.map((a) => a.finished.catch(() => {}))).then(() => {
        if (transRef.current !== s || !s.reversing) return; transRef.current = null; settle(); cleanupRun(s.run);
      });
    }
  }
  function forwardTrans() {
    const s = transRef.current; if (!s || !s.reversing) return;
    s.reversing = false; curRef.current = s.to; setCurIdx(s.to);
    const pages = pageEls();
    s.swapTimer = setTimeout(() => {
      if (transRef.current === s && !s.reversing) { pages[s.to].style.zIndex = 20; pages[s.from].style.zIndex = 10; }
    }, 220);
    if (s.run.tl) s.run.tl.play();
    else {
      s.run.anims.forEach((a) => { try { a.updatePlaybackRate(1); a.play() } catch (e) {} });
      let maxEnd = 0;
      s.run.anims.forEach((a) => { const t = a.effect.getComputedTiming(); maxEnd = Math.max(maxEnd, (t.delay || 0) + (t.duration || 0)); });
      s.run.cancelTimer = () => {};
      setTimeout(() => { if (transRef.current === s && !s.reversing) { transRef.current = null; settle(); cleanupRun(s.run); } }, Math.max(120, maxEnd * .6));
    }
  }
  function go(next) {
    const pages = pageEls();
    next = Math.max(0, Math.min(pages.length - 1, next));
    if (!openedRef.current) return;
    if (pendingRef.current && next === pendingRef.current.next) return;
    const trans = transRef.current;
    if (trans) {
      if (next === trans.from && !trans.reversing) { reverseTrans(); return; }
      if (next === trans.to && trans.reversing) { forwardTrans(); return; }
      if (next === trans.to || next === trans.from) return;
      finishTrans();
      if (next === curRef.current) return;
    }
    if (next === curRef.current) { pendingRef.current = null; return; }
    /* Decode the target page first (max 400ms) so layers never pop in. */
    if (!transRef.current && !reducedRef.current) {
      const pending = [...pages[next].querySelectorAll("img")]
        .filter((img) => !img.complete || !img.naturalWidth);
      if (pending.length) {
        const token = { next }; pendingRef.current = token;
        Promise.race([
          Promise.all(pending.map((img) => img.decode ? img.decode().catch(() => {}) : Promise.resolve())),
          new Promise((r) => setTimeout(r, 400)),
        ]).then(() => { if (pendingRef.current === token) { pendingRef.current = null; go(next); } });
        return;
      }
    }
    pendingRef.current = null;
    const dir = next > curRef.current ? 1 : -1, from = pages[curRef.current], to = pages[next], fromIdx = curRef.current;
    curRef.current = next; setCurIdx(next);
    if (reducedRef.current) {
      to.style.display = "block"; to.style.zIndex = 20; from.style.display = "block"; from.style.zIndex = 10;
      const a = to.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease", fill: "both" });
      const rs = { from: fromIdx, to: next, dir, reduced: true, anims: [a] };
      transRef.current = rs;
      a.onfinish = () => { if (transRef.current !== rs) return; transRef.current = null; settle(); a.cancel(); };
      return;
    }
    deckRef.current.classList.add("transitioning");
    from.style.display = "block"; to.style.display = "block";
    from.style.zIndex = 20; to.style.zIndex = 10;
    from.setAttribute("aria-hidden", "true"); to.setAttribute("aria-hidden", "false");
    const state = { from: fromIdx, to: next, dir, reversing: false };
    transRef.current = state;
    const run = runSteps(exitSteps(from, dir, 0).concat(enterSteps(to, dir, .04)), () => {
      if (transRef.current !== state) return; transRef.current = null; settle(); cleanupRun(run);
    });
    state.run = run;
    state.swapTimer = setTimeout(() => {
      if (transRef.current === state && !state.reversing) { to.style.zIndex = 20; from.style.zIndex = 10; }
    }, 420);
  }
  const goRef = useRef(go); goRef.current = go;

  /* ---- generated music (same melody as preview) ---- */
  function setMusic(on) {
    const m = musicRef.current;
    m.wanted = on; setMusicPlaying(on);
    const token = ++m.token;
    if (!on) { clearInterval(m.timer); m.timer = null; if (m.ac && m.ac.suspend) m.ac.suspend().catch(() => {}); return; }
    const scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];
    const melody = [4, 5, 6, 5, 4, 3, 4, -1, 2, 3, 4, 3, 2, 1, 2, -1, 4, 5, 6, 7, 6, 5, 4, 3, 2, 3, 2, 1, 0, -1, -1, -1];
    const note = (f, t, dur, type, vol) => {
      const o = m.ac.createOscillator(), g = m.ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .04);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(m.master); o.start(t); o.stop(t + dur + .1);
    };
    const playStep = () => {
      const t = m.ac.currentTime + .05, n = melody[m.step % melody.length];
      if (n >= 0) { note(scale[n], t, .55, "triangle", .15); note(scale[n] * 2, t, .3, "sine", .04); }
      if (m.step % 8 === 0) note(146.83, t, 1.6, "sine", .11);
      if (m.step % 8 === 4) note(220, t, 1.2, "sine", .08);
      if (m.step % 2 === 0) note(1200, t, .06, "square", .01);
      m.step++;
    };
    setTimeout(() => {
      if (token !== m.token || !m.wanted) return;
      try {
        if (!m.ac) {
          const Ctor = window.AudioContext || window.webkitAudioContext; if (!Ctor) return;
          m.ac = new Ctor(); m.master = m.ac.createGain(); m.master.gain.value = .9;
          const delay = m.ac.createDelay(); delay.delayTime.value = .28;
          const fb = m.ac.createGain(); fb.gain.value = .25;
          const wet = m.ac.createGain(); wet.gain.value = .18;
          m.master.connect(m.ac.destination); m.master.connect(delay);
          delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(m.ac.destination);
        }
        if (m.ac.resume) m.ac.resume().catch(() => {});
        if (!m.timer) { playStep(); m.timer = setInterval(playStep, 340); }
      } catch (err) {}
    }, 650);
  }
  function startPetals() {
    const st = petalsRefState.current;
    if (st.started || reducedRef.current) return; st.started = true;
    const c = petalsRef.current, ctx = c.getContext("2d");
    let W, H, last = 0;
    const size = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; };
    size(); addEventListener("resize", size);
    const N = innerWidth < 600 ? 16 : 24, ps = [];
    for (let i = 0; i < N; i++) ps.push({ x: Math.random(), y: Math.random(), s: 5 + Math.random() * 8, r: Math.random() * 6.28, vr: (Math.random() - .5) * .02, vy: .0011 + Math.random() * .0022, ph: Math.random() * 6.28, hue: Math.random() });
    const loop = (t) => {
      st.raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 33) return; last = t;
      ctx.clearRect(0, 0, W, H);
      for (const q of ps) {
        q.y += q.vy; q.r += q.vr; if (q.y > 1.05) { q.y = -.05; q.x = Math.random(); }
        const x = q.x * W + Math.sin(t / 1400 + q.ph) * 22, y = q.y * H;
        ctx.setTransform(Math.cos(q.r), Math.sin(q.r), -Math.sin(q.r), Math.cos(q.r), x, y);
        ctx.fillStyle = q.hue > .5 ? "rgba(180,40,64,.8)" : "rgba(232,140,60,.85)";
        ctx.beginPath(); ctx.ellipse(0, 0, q.s, q.s * .55, 0, 0, 6.29); ctx.fill();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };
    st.raf = requestAnimationFrame(loop);
  }
  function openGate() {
    if (openedRef.current) return;
    openedRef.current = true; setOpened(true);
    const gate = gateRef.current, pages = pageEls();
    if (reducedRef.current) {
      gate.style.display = "none"; settle();
    } else {
      /* Flap hinges open, envelope slides down/out while the Save the
         Date layers stagger in behind it in depth order. */
      deckRef.current.classList.add("transitioning");
      const run = runSteps(enterSteps(pages[0], 1, .62), () => {
        deckRef.current.classList.remove("transitioning"); cleanupRun(run);
      });
      if (gsap) {
        gsap.timeline()
          .to(sealRef.current, { scale: .55, opacity: 0, duration: .35, ease: "power2.in" }, 0)
          .to(gateTextRef.current, { opacity: 0, y: 16, duration: .35, ease: "power2.in" }, 0)
          .to(flapRef.current, { rotationX: -104, transformPerspective: 1200, transformOrigin: "50% 0%", duration: 1, ease: "power2.inOut" }, .1)
          .to(gate, { yPercent: 103, duration: .9, ease: "power3.inOut" }, .78)
          .set(gate, { display: "none" });
      } else {
        sealRef.current.animate(
          [{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
           { transform: "translate(-50%,-50%) scale(.55)", opacity: 0 }],
          { duration: 350, easing: "ease-in", fill: "forwards" });
        gateTextRef.current.animate(
          [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(16px)" }],
          { duration: 350, easing: "ease-in", fill: "forwards" });
        flapRef.current.animate(
          [{ transform: "rotateX(0deg)" }, { transform: "rotateX(-104deg)" }],
          { duration: 1000, delay: 100, easing: "cubic-bezier(.6,.02,.25,1)", fill: "forwards" });
        const slide = gate.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(103%)" }],
          { duration: 900, delay: 780, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
        slide.onfinish = () => { gate.style.display = "none"; };
      }
      mashaRef.current.animate(
        [{ opacity: 0, transform: "translateY(14px) scale(.94)" }, { opacity: 1, transform: "translateY(0) scale(1)", offset: .35 }, { opacity: 1, offset: .7 }, { opacity: 0, transform: "translateY(-10px)" }],
        { duration: 2100, delay: 950, easing: "ease-in-out", fill: "forwards" });
    }
    setMusic(true);
    setTimeout(() => { if (window.requestIdleCallback) requestIdleCallback(startPetals, { timeout: 1200 }); else startPetals(); }, 1250);
  }

  useEffect(() => {
    settle();
    deckRef.current.querySelectorAll(".art").forEach((img) => {
      if (img.complete && img.naturalWidth) img.classList.add("loaded");
    });
    const phone = phoneRef.current, deck = deckRef.current;
    const onPointer = (e) => {
      if (!openedRef.current || reducedRef.current || transRef.current || e.pointerType !== "mouse" || !gsap) return;
      const r = phone.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - .5;
      pageEls()[curRef.current].querySelectorAll(".layer").forEach((el) => {
        const d = parseFloat(el.dataset.depth || 0);
        gsap.to(el, { x: dx * d * -14, duration: .7, ease: "power2.out", overwrite: "auto" });
      });
    };
    phone.addEventListener("pointermove", onPointer);
    let ty = null, tx = null;
    const onTouchStart = (e) => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
      if (ty === null || !openedRef.current) return;
      const dy = e.changedTouches[0].clientY - ty, dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) goRef.current(curRef.current + (dy < 0 ? 1 : -1));
      ty = null;
    };
    deck.addEventListener("touchstart", onTouchStart, { passive: true });
    deck.addEventListener("touchend", onTouchEnd, { passive: true });
    let wheelLock = false;
    const onWheel = (e) => {
      if (!openedRef.current || wheelLock || rsvpOpenRef.current) return;
      if (Math.abs(e.deltaY) < 24) return;
      wheelLock = true; goRef.current(curRef.current + (e.deltaY > 0 ? 1 : -1));
      setTimeout(() => { wheelLock = false; }, 620);
    };
    const onKey = (e) => {
      if (!openedRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") goRef.current(curRef.current + 1);
      if (e.key === "ArrowUp" || e.key === "PageUp") goRef.current(curRef.current - 1);
    };
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      phone.removeEventListener("pointermove", onPointer);
      deck.removeEventListener("touchstart", onTouchStart);
      deck.removeEventListener("touchend", onTouchEnd);
      removeEventListener("wheel", onWheel);
      removeEventListener("keydown", onKey);
      clearInterval(musicRef.current.timer);
      cancelAnimationFrame(petalsRefState.current.raf);
      if (musicRef.current.ac) musicRef.current.ac.close().catch(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Loading strategy: gate + Save eager/high; after opening, the next
     page prefetches at low priority; later pages stay lazy until near. */
  const loadPropsFor = (pageIndex) => {
    if (pageIndex === 0) return { loading: "eager", fetchpriority: "high" };
    if (opened && pageIndex === curIdx) return { loading: "eager", fetchpriority: "high" };
    if (opened && pageIndex === curIdx + 1) return { loading: "eager", fetchpriority: "low" };
    return { loading: "lazy", fetchpriority: "low" };
  };
  const renderItem = (item, page, pageIndex, i) => {
    const lp = loadPropsFor(pageIndex);
    if (item.n) return (
      <img key={i} className={"layer " + (item.c || "")} src={LAYER_BASE + item.n + ".webp"} alt=""
        decoding="async" data-depth={item.d || 0} style={item.s} {...lp} />
    );
    switch (item.t) {
      case "art": return (
        <img key={i} className={"art behind" + (item.soft ? " behind-soft" : "")}
          src={item.event ? page.event.img : BASE + item.src} alt="" decoding="async" {...lp}
          onLoad={(e) => e.currentTarget.classList.add("loaded")} />
      );
      case "plaque": return <Plaque key={i} e={page.event} loadProps={lp} />;
      case "mapcard": return <MapCard key={i} e={page.event} />;
      case "saveTitle": return <div key={i} className="save-title script anim">Save the Date</div>;
      case "namePlaque": return (
        <div key={i} className="name-plaque anim">
          <img className="layer plaque-img" src={LAYER_BASE + "name-plaque.webp"} alt="" decoding="async" {...lp} />
          <div className="name-text">
            <div className="names script">{cfg.bride} <span className="amp">&amp;</span> {cfg.groom}</div>
            <div className="when">{cfg.weddingDate} · {cfg.city}</div>
          </div>
        </div>
      );
      case "thanksPlaque": return (
        <div key={i} className="thanks2 anim">
          <img className="layer plaque-img" src={LAYER_BASE + "thanks-plaque.webp"} alt="" decoding="async" {...lp} />
          <div className="thanks-text">
            <h2 className="script">Thank you</h2>
            <div className="sub">for being part of<br />our celebration.</div>
            <div className="see">See you at the wedding!</div>
            <div className="orn" style={{ justifyContent: "center", marginTop: 10 }}>✦</div>
            <div className="cd">Contact Details</div>
            <div className="fam">
              {cfg.contacts.map((c, j) => (
                <span key={j}>{j > 0 && <br />}{c[0]}<br /><a href={"tel:" + c[1].replace(/\s/g, "")}>{c[1]}</a></span>
              ))}
              <br />Email: {cfg.email}
            </div>
          </div>
        </div>
      );
      case "rsvp": return (
        <button key={i} className="rsvp-pill anim" onClick={() => { rsvpOpenRef.current = true; setRsvpOpen(true); }}>
          <small>RSVP</small><span className="script">Aa rahe hain?</span>
        </button>
      );
      default: return null;
    }
  };

  return (
    <div className="haveli-dusk">
      <main className="phone" ref={phoneRef}>
        <canvas className="petals" ref={petalsRef}></canvas>
        <section className="deck" ref={deckRef} aria-live="polite">
          {pagesData.map((page, pageIndex) => (
            <section key={page.key} className="page" data-label={page.label}
              style={{ display: pageIndex === 0 ? "block" : "none", zIndex: pageIndex === 0 ? 10 : 1 }}
              aria-hidden={pageIndex !== 0}>
              {page.items.map((item, i) => renderItem(item, page, pageIndex, i))}
              {page.hint && <div className="hint"><span className="chev">⌃</span>Swipe Up</div>}
              <div className="credit">ADM Invitations</div>
            </section>
          ))}
        </section>
        <div className="masha script" ref={mashaRef}>MashaAllah</div>
        <button className={"musicbtn" + (musicPlaying ? " playing" : "")} aria-label="Toggle music"
          aria-pressed={musicPlaying} hidden={!opened} onClick={() => setMusic(!musicRef.current.wanted)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
          <span className="eq"><i></i><i></i><i></i></span>
        </button>
        <a className="callbtn" href={"tel:" + cfg.contacts[0][1].replace(/\s/g, "")} aria-label="Call the family" hidden={!opened}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
        </a>
        <nav className="dots" aria-label="Invitation pages" hidden={!opened}>
          {pagesData.map((page, i) => (
            <button key={page.key} aria-label={"Go to " + page.label} className={i === curIdx ? "on" : ""}
              onClick={() => go(i)}><i></i></button>
          ))}
        </nav>
        <div className="gate" ref={gateRef} role="button" tabIndex={0} aria-label="Open the wedding invitation"
          onClick={openGate}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGate(); } }}>
          <img className="gate-body" src={LAYER_BASE + "envelope-body.webp"} alt="" fetchpriority="high" decoding="async" />
          <img className="gate-flap" ref={flapRef} src={LAYER_BASE + "envelope-flap.webp"} alt="" fetchpriority="high" decoding="async" />
          <div className="gate-ui">
            <button className="seal" ref={sealRef} aria-label="Open the invitation" tabIndex={-1}>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="24" cy="24" r="21" strokeDasharray="2 3" /><g fill="currentColor" stroke="none"><ellipse cx="24" cy="14" rx="4" ry="7" /><ellipse cx="24" cy="34" rx="4" ry="7" /><ellipse cx="14" cy="24" rx="7" ry="4" /><ellipse cx="34" cy="24" rx="7" ry="4" /><ellipse cx="17" cy="17" rx="3.4" ry="6" transform="rotate(-45 17 17)" /><ellipse cx="31" cy="31" rx="3.4" ry="6" transform="rotate(-45 31 31)" /><ellipse cx="31" cy="17" rx="3.4" ry="6" transform="rotate(45 31 17)" /><ellipse cx="17" cy="31" rx="3.4" ry="6" transform="rotate(45 17 31)" /></g><circle cx="24" cy="24" r="4.5" fill="#7E1220" stroke="currentColor" /></svg>
            </button>
            <div className="gate-text" ref={gateTextRef}>
              <div className="orn">✦</div>
              <h1>Wedding Invitation</h1>
              <div className="orn">✦</div>
              <div className="tap">Tap to Open</div>
              <div className="orn">✦</div>
            </div>
          </div>
        </div>
        {rsvpOpen && (
          <Suspense fallback={null}>
            <RsvpModal onClose={() => { rsvpOpenRef.current = false; setRsvpOpen(false); }} onRsvp={onRsvp} />
          </Suspense>
        )}
      </main>
    </div>
  );
}
