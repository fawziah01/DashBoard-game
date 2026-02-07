import PlayStation5 from "../assets/image/PlayStation5.webp";
import XboxSeriesX from "../assets/image/XboxSeriesX.avif";
import NintendoSwitch from "../assets/image/NintendoSwitch.avif";
import DualSenseController from "../assets/image/DualSenseController.webp";
import XboxWirelessController from "../assets/image/XboxWirelessController.webp";
import HyperXCloudHeadset from "../assets/image/HyperXCloudHeadset.webp";
import SteelSeriesArctisHeadset from "../assets/image/SteelSeriesArctisHeadset.webp";
import MechanicalGamingKeyboard from "../assets/image/MechanicalGamingKeyboard.webp";
import GamingMouse from "../assets/image/GamingMouse.webp";
import GamingChair from "../assets/image/GamingChair.webp";
import HzGamingMonitor from "../assets/image/HzGamingMonitor.avif";
export const productData = [
  {
    id: 1,
    name: "PlayStation 5",
    catagory: "consoles",
    price: "3500",
    stock: "1000",
    active: "true",
    Image: PlayStation5,
  },

  {
    id: 2,
    name: "Xbox Series X",
    catagory: "consoles",
    price: "3300",
    stock: "800",
    active: "true",
    Image: XboxSeriesX,
  },
  {
    id: 3,
    name: "Nintendo Switch",
    catagory: "consoles",
    price: "1800",
    stock: "600",
    active: "true",
    Image: NintendoSwitch,
  },

  {
    id: 4,
    name: "DualSense Controller",
    catagory: "controllers",
    price: "350",
    stock: "1500",
    active: "true",
    Image: DualSenseController,
  },
  {
    id: 5,
    name: "Xbox Wireless Controller",
    catagory: "controllers",
    price: "320",
    stock: "1200",
    active: "true",
    Image: XboxWirelessController,
  },

  {
    id: 6,
    name: "HyperX Cloud Headset",
    catagory: "headsets",
    price: "450",
    stock: "700",
    active: "true",
    Image: HyperXCloudHeadset,
  },
  {
    id: 7,
    name: "SteelSeries Arctis Headset",
    catagory: "headsets",
    price: "600",
    stock: "500",
    active: "true",
    Image: SteelSeriesArctisHeadset,
  },

  {
    id: 8,
    name: "Mechanical Gaming Keyboard",
    catagory: "keyboards_mice",
    price: "500",
    stock: "900",
    active: "true",
    Image: MechanicalGamingKeyboard,
  },
  {
    id: 9,
    name: "Gaming Mouse",
    catagory: "keyboards_mice",
    price: "250",
    stock: "1300",
    active: "true",
    Image: GamingMouse,
  },

  {
    id: 10,
    name: "Gaming Chair",
    catagory: "chairs_monitors",
    price: "1200",
    stock: "400",
    active: "true",
    Image: GamingChair,
  },
  {
    id: 11,
    name: "144Hz Gaming Monitor",
    catagory: "chairs_monitors",
    price: "1500",
    stock: "300",
    active: "true",
    Image: HzGamingMonitor,
  },
];

export const OrderPage = [
  {
    id: 1,
    customerName: "Sarah Alotibi",
    email: "sarah-123@gmail.com",
    date: "2026-1-25",
    status: "completed",
    items: [
      { product: "Mechanical Gaming Keyboard", qty: 2, price: 1800 },
      { product: "144Hz Gaming Monitor", qty: 1, price: 1500 },
    ],
  },
  {
    id: 2,
    customerName: "Ahmed Hassan",
    email: "ahmed.hassan@gmail.com",
    date: "2026-1-20",
    status: "completed",
    items: [{ product: "PlayStation 5", qty: 1, price: 3500 }],
  },
  {
    id: 3,
    customerName: "Fatima Al-Dosari",
    email: "fatima.dosari@gmail.com",
    date: "2026-1-18",
    status: "pending",
    items: [
      { product: "Xbox Series X", qty: 1, price: 3300 },
      { product: "Xbox Wireless Controller", qty: 2, price: 640 },
    ],
  },
  {
    id: 4,
    customerName: "Mohammed Al-Rashid",
    email: "m.rashid@gmail.com",
    date: "2026-1-15",
    status: "completed",
    items: [{ product: "Nintendo Switch", qty: 1, price: 1800 }],
  },
  {
    id: 5,
    customerName: "Noor Al-Otaibi",
    email: "noor.otaibi@gmail.com",
    date: "2026-1-22",
    status: "processing",
    items: [
      { product: "DualSense Controller", qty: 3, price: 1050 },
      { product: "HyperX Cloud Headset", qty: 1, price: 450 },
    ],
  },
  {
    id: 6,
    customerName: "Layla Al-Qahtani",
    email: "layla.qahtani@gmail.com",
    date: "2026-1-10",
    status: "completed",
    items: [
      { product: "SteelSeries Arctis Headset", qty: 1, price: 600 },
      { product: "Gaming Mouse", qty: 2, price: 500 },
    ],
  },
  {
    id: 7,
    customerName: "Salman Al-Kandari",
    email: "salman.kandari@gmail.com",
    date: "2026-1-28",
    status: "cancelled",
    items: [
      { product: "Mechanical Gaming Keyboard", qty: 1, price: 500 },
      { product: "Gaming Chair", qty: 1, price: 1200 },
    ],
  },
  {
    id: 8,
    customerName: "Hana Al-Shammari",
    email: "hana.shammari@gmail.com",
    date: "2026-2-01",
    status: "completed",
    items: [{ product: "144Hz Gaming Monitor", qty: 2, price: 3000 }],
  },
  {
    id: 9,
    customerName: "Karim Al-Fahad",
    email: "karim.fahad@gmail.com",
    date: "2026-1-12",
    status: "completed",
    items: [
      { product: "PlayStation 5", qty: 1, price: 3500 },
      { product: "DualSense Controller", qty: 2, price: 700 },
      { product: "HyperX Cloud Headset", qty: 1, price: 450 },
    ],
  },
  {
    id: 10,
    customerName: "Rayan Al-Mansouri",
    email: "rayan.mansouri@gmail.com",
    date: "2026-1-30",
    status: "cancelled",
    items: [
      { product: "Gaming Mouse", qty: 1, price: 250 },
      { product: "Mechanical Gaming Keyboard", qty: 1, price: 500 },
    ],
  },
];
