// Placeholder API service functions
// These will be replaced with actual Laravel backend API calls
import api from "./index";

// Helper: sanitize backend string fields (treat 'null', 'undefined', empty, '#') as null
function sanitizeField(value) {
  if (value === null || value === undefined) return null;
  const s = String(value).trim();
  if (!s) return null;
  const lower = s.toLowerCase();
  if (lower === "null" || lower === "undefined" || s === "#") return null;
  return s;
}

// Mock data for development
const mockCategories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    image: "https://via.placeholder.com/200x150?text=Electronics",
    icon: "📱",
  },
  {
    id: 2,
    name: "Fashion",
    slug: "fashion",
    image: "https://via.placeholder.com/200x150?text=Fashion",
    icon: "👗",
  },
  {
    id: 3,
    name: "Home & Garden",
    slug: "home-garden",
    image: "https://via.placeholder.com/200x150?text=Home+Garden",
    icon: "🏠",
  },
  {
    id: 4,
    name: "Sports",
    slug: "sports",
    image: "https://via.placeholder.com/200x150?text=Sports",
    icon: "⚽",
  },
  {
    id: 5,
    name: "Books",
    slug: "books",
    image: "https://via.placeholder.com/200x150?text=Books",
    icon: "📚",
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    image: "https://via.placeholder.com/200x150?text=Beauty",
    icon: "💄",
  },
];

const mockStores = [
  {
    id: 1,
    name: "TechWorld Store",
    description: "Your one-stop shop for all electronics",
    banner: "https://via.placeholder.com/800x300?text=TechWorld+Banner",
    logo: "https://via.placeholder.com/100x100?text=TW",
    rating: 4.5,
    reviewCount: 128,
    category: "Electronics",
    isVerified: true,
  },
  {
    id: 2,
    name: "Fashion Hub",
    description: "Trendy fashion for everyone",
    banner: "https://via.placeholder.com/800x300?text=Fashion+Hub+Banner",
    logo: "https://via.placeholder.com/100x100?text=FH",
    rating: 4.2,
    reviewCount: 89,
    category: "Fashion",
    isVerified: true,
  },
  {
    id: 3,
    name: "Home Decor Plus",
    description: "Beautiful home decorations",
    banner: "https://via.placeholder.com/800x300?text=Home+Decor+Banner",
    logo: "https://via.placeholder.com/100x100?text=HD",
    rating: 4.7,
    reviewCount: 156,
    category: "Home & Garden",
    isVerified: false,
  },
];

const mockProducts = {
  1: [
    // TechWorld Store products
    {
      id: 1,
      name: "Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation",
      price: 99.99,
      image: "https://via.placeholder.com/300x300?text=Headphones",
      rating: 4.3,
      reviewCount: 45,
      inStock: true,
    },
    {
      id: 2,
      name: "Smartphone Case",
      description: "Protective case for your smartphone",
      price: 19.99,
      image: "https://via.placeholder.com/300x300?text=Phone+Case",
      rating: 4.1,
      reviewCount: 23,
      inStock: true,
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      description: "Portable Bluetooth speaker with great sound",
      price: 79.99,
      image: "https://via.placeholder.com/300x300?text=Speaker",
      rating: 4.5,
      reviewCount: 67,
      inStock: false,
    },
  ],
  2: [
    // Fashion Hub products
    {
      id: 4,
      name: "Summer Dress",
      description: "Elegant summer dress perfect for any occasion",
      price: 49.99,
      image: "https://via.placeholder.com/300x300?text=Summer+Dress",
      rating: 4.4,
      reviewCount: 34,
      inStock: true,
    },
    {
      id: 5,
      name: "Denim Jacket",
      description: "Classic denim jacket for casual wear",
      price: 69.99,
      image: "https://via.placeholder.com/300x300?text=Denim+Jacket",
      rating: 4.2,
      reviewCount: 28,
      inStock: true,
    },
  ],
  3: [
    // Home Decor Plus products
    {
      id: 6,
      name: "Decorative Vase",
      description: "Beautiful ceramic vase for your home",
      price: 39.99,
      image: "https://via.placeholder.com/300x300?text=Vase",
      rating: 4.6,
      reviewCount: 19,
      inStock: true,
    },
    {
      id: 7,
      name: "Wall Art",
      description: "Modern wall art to enhance your space",
      price: 89.99,
      image: "https://via.placeholder.com/300x300?text=Wall+Art",
      rating: 4.8,
      reviewCount: 42,
      inStock: true,
    },
  ],
};

// Normalize product shape from various backend formats
function normalizeProduct(raw) {
  if (!raw) return null;
  // Collect images from multiple possible fields and dedupe
  const imageCandidates = [];
  if (Array.isArray(raw.images)) imageCandidates.push(...raw.images);
  if (Array.isArray(raw.original_images)) imageCandidates.push(...raw.original_images);
  if (raw.image) imageCandidates.push(raw.image);
  if (raw.original_image) imageCandidates.push(raw.original_image);
  if (raw.image_url) imageCandidates.push(raw.image_url);
  if (raw.picture) imageCandidates.push(raw.picture);
  if (raw.image_url_1) imageCandidates.push(raw.image_url_1);
  if (raw.image_1) imageCandidates.push(raw.image_1);
  const images = Array.from(
    new Set(
      imageCandidates
        .filter(Boolean)
        .map((s) => String(s))
    )
  );
  const image = images[0] || "/no-image.png";

  // Price handling with formatted display from API when available
  const rawPrice =
    raw.price_formated ||
    raw.price_text ||
    raw.price_display ||
    raw.amount ||
    raw.price ||
    null;
  const numeric = typeof rawPrice === "string" ? parseFloat(String(rawPrice).replace(/[^0-9.]/g, "")) : rawPrice;

  // Stock handling: prefer explicit status and quantity
  const stockStatus = (raw.stock_status || raw.status_text || "").toString().toLowerCase();
  const stockStatusId = typeof raw.stock_status_id !== "undefined" ? Number(raw.stock_status_id) : null;
  const quantity = typeof raw.quantity !== "undefined" ? Number(raw.quantity) : null;
  const inStockByStatus = stockStatus ? !stockStatus.includes("out of stock") && !stockStatus.includes("unavailable") : undefined;
  const inStockById = stockStatusId !== null ? ![0, -1, 5].includes(stockStatusId) : undefined; // 5 often means Out Of Stock
  const inStockByQty = quantity !== null ? quantity > 0 : undefined;
  const computeInStock = () => {
    if (typeof inStockByStatus !== "undefined") return inStockByStatus;
    if (typeof inStockById !== "undefined") return inStockById;
    if (typeof inStockByQty !== "undefined") return inStockByQty;
    if (typeof raw.in_stock !== "undefined") return !!raw.in_stock;
    if (typeof raw.stock !== "undefined") return Number(raw.stock) > 0;
    return true;
  };

  return {
    id: raw.product_id ?? raw.id ?? raw._id ?? null,
    name: raw.name ?? raw.title ?? raw.product_name ?? "Product",
    description: raw.description ?? raw.short_description ?? raw.desc ?? "",
    images,
    image,
    price: Number.isFinite(numeric) ? numeric : (typeof raw.price === "number" ? raw.price : null),
    priceDisplay:
      (typeof raw.price_formated !== "undefined" && raw.price_formated) ||
      rawPrice ||
      (Number.isFinite(numeric) ? `$${numeric}` : null),
    rating: raw.rating ?? raw.average_rating ?? null,
    reviewCount: raw.reviewCount ?? raw.total_reviews ?? 0,
    inStock: computeInStock(),
    stock_status: raw.stock_status || null,
    quantity: quantity,
    manufacturer: raw.manufacturer || null,
    model: raw.model || null,
    sku: raw.sku || null,
    attributeGroups: Array.isArray(raw.attribute_groups) ? raw.attribute_groups : [],
    options: Array.isArray(raw.options) ? raw.options : [],
    storeId: raw.store_id ?? raw.storeId ?? (raw.store && (raw.store.id || raw.store.store_id)) ?? null,
    raw,
  };
}

const mockReviews = {
  stores: {
    1: [
      {
        id: 1,
        userId: 1,
        userName: "John Doe",
        userAvatar: "https://via.placeholder.com/40",
        rating: 5,
        comment: "Great store with excellent products and fast delivery!",
        date: "2024-01-15",
      },
      {
        id: 2,
        userId: 2,
        userName: "Jane Smith",
        userAvatar: "https://via.placeholder.com/40",
        rating: 4,
        comment:
          "Good selection of electronics, customer service could be better.",
        date: "2024-01-10",
      },
    ],
  },
  products: {
    1: [
      {
        id: 1,
        userId: 1,
        userName: "John Doe",
        userAvatar: "https://via.placeholder.com/40",
        rating: 5,
        comment: "Amazing sound quality! Highly recommended.",
        date: "2024-01-12",
      },
    ],
  },
};

// API Functions
export const getCategories = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { success: true, data: mockCategories };
};

export const getStores = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { success: true, data: mockStores };
};

/**
 * Send contact form data to backend
 * POST /contact
 * @param {object} payload { name, email, subject, message }
 */
export const sendContact = async (payload) => {
  try {
  const response = await api.post("/contact", payload);
    // Normalize response
    if (response && (response.status === 200 || response.status === 201)) {
      return { success: true, data: response.data };
    }
    return { success: false, error: response?.data || "Unknown response" };
  } catch (e) {
    const err = e?.response?.data?.message || e?.message || "Request failed";
    return { success: false, error: err };
  }
};

export const getCategoryBySlug = async (slug) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const category = mockCategories.find((c) => c.slug === String(slug));
  return { success: !!category, data: category };
};

export const getStoresByCategory = async (categoryIdOrSlug) => {
  // Try real API first: GET /getstoresbycategoryid/:id
  try {
    const id = String(categoryIdOrSlug);
    console.log("🔍 Calling API: /getstoresbycategoryid/" + id);
    const res = await api.get(`/getstoresbycategoryid/${encodeURIComponent(id)}`);
    console.log("📦 API Raw Response:", res);
    if (res && res.data) {
      const payload = res.data;
      console.log("📦 API Payload:", payload);
      // Normalize different API shapes. Prefer payload.data.stores when present.
      const dataArray =
        (payload.data && Array.isArray(payload.data.stores) && payload.data.stores) ||
        (Array.isArray(payload.stores) && payload.stores) ||
        (Array.isArray(payload.data) && payload.data) ||
        (Array.isArray(payload) && payload) ||
        [];
      console.log("📦 Data Array extracted:", dataArray.length, "items");
      const ok = payload.success === 1 || payload.success === true || dataArray.length >= 0;
      // Map incoming store objects to a consistent shape used by the UI
      const mapped = (Array.isArray(dataArray) ? dataArray : []).map((s) => ({
        id: s.id ?? s.store_id ?? s.storeId ?? s._id ?? s.slug ?? null,
        name: s.name ?? s.store_name ?? s.title ?? "",
        description: s.description ?? s.desc ?? s.summary ?? "",
        logo: s.profile_image ?? s.logo ?? s.avatar ?? null,
        banner: s.background_image ?? s.banner ?? null,
        rating: s.average_rating ? Number(s.average_rating) : s.rating ?? null,
        reviewCount: s.total_reviews ? Number(s.total_reviews) : s.reviewCount ?? 0,
        category: s.category ?? s.category_id ?? null,
        raw: s,
      }));
      console.log("✅ Mapped stores:", mapped.length, "items");

      if (Array.isArray(mapped) && mapped.length === 0) {
        // try to find mock fallback
        let mockCat = null;
        if (typeof categoryIdOrSlug === "number" || /^[0-9]+$/.test(String(categoryIdOrSlug))) {
          mockCat = mockCategories.find((c) => c.id === Number(categoryIdOrSlug));
        } else {
          mockCat = mockCategories.find((c) => c.slug === String(categoryIdOrSlug));
        }
        if (mockCat) {
          const fallbackStores = mockStores.filter((s) => s.category === mockCat.name);
          if (fallbackStores && fallbackStores.length > 0) {
            // map fallback stores to same shape
            const fb = fallbackStores.map((s) => ({
              id: s.id,
              name: s.name,
              description: s.description,
              logo: s.logo,
              banner: s.banner,
              rating: s.rating,
              reviewCount: s.reviewCount || 0,
              category: s.category,
              raw: s,
            }));
            return { success: true, data: fb };
          }
        }
      }
      return { success: !!ok, data: mapped };
    }
  } catch (err) {
    // If the API call fails (404, CORS, etc.) we'll fallback to mock data below
    console.warn("getStoresByCategory API failed, falling back to mock:", err?.message || err);
  }

  // Accept id or slug for convenience (local mock fallback)
  await new Promise((resolve) => setTimeout(resolve, 500));
  let category = null;
  if (
    typeof categoryIdOrSlug === "number" ||
    /^[0-9]+$/.test(String(categoryIdOrSlug))
  ) {
    category = mockCategories.find((c) => c.id === Number(categoryIdOrSlug));
  } else {
    category = mockCategories.find((c) => c.slug === String(categoryIdOrSlug));
  }
  if (!category) return { success: false, data: [] };
  const stores = mockStores.filter((s) => s.category === category.name);
  return { success: true, data: stores };
};

export const getStore = async (storeId) => {
  // Try real API first
  try {
    const res = await api.get(`/store/${storeId}`);
    // Accept different API shapes: { success: 1|true, data: {...} } or direct object
    if (res && res.data) {
      const payload = res.data;
      const raw = payload.data || payload;
      // Some APIs wrap the store under data.store_info (and may also include products)
      const dataObj = (raw && (raw.store_info || raw.store || raw)) || null;
      if (!dataObj) return { success: false, data: null };

      // Normalize store shape so UI can rely on `logo` and `banner` fields
      const normalized = {
        id: dataObj.store_id ?? dataObj.id ?? dataObj._id ?? dataObj.slug ?? null,
        name: sanitizeField(dataObj.name ?? dataObj.store_name ?? dataObj.title ?? "") || "",
        description: sanitizeField(dataObj.description ?? dataObj.desc ?? dataObj.summary ?? "") || "",
        logo: sanitizeField(dataObj.profile_image ?? dataObj.logo ?? dataObj.avatar ?? null),
        banner: sanitizeField(dataObj.background_image ?? dataObj.banner ?? dataObj.cover ?? null),
        owner: sanitizeField(dataObj.owner ?? dataObj.store_owner ?? null),
        email: sanitizeField(dataObj.email ?? null),
        telephone: sanitizeField(dataObj.telephone ?? dataObj.phone ?? null),
        address: sanitizeField(dataObj.address ?? null),
        whatsapp: sanitizeField(dataObj.whatsapp ?? null),
        facebook: sanitizeField(dataObj.facebook ?? null),
        twitter: sanitizeField(dataObj.twitter ?? null),
        instagram: sanitizeField(dataObj.instagram ?? null),
        linkedin: sanitizeField(dataObj.linkedin ?? null),
        youtube: sanitizeField(dataObj.youtube ?? null),
        tiktok: sanitizeField(dataObj.tiktok ?? null),
        average_rating: dataObj.average_rating ?? dataObj.rating ?? null,
        total_reviews: dataObj.total_reviews ?? dataObj.reviewCount ?? 0,
        raw: dataObj,
      };
      const ok = payload.success === 1 || payload.success === true || !!payload.data;
      return { success: ok, data: normalized };
    }
    return { success: false, data: null };
  } catch (error) {
    console.warn(
      "getStore API failed, falling back to mock data:",
      error?.message || error
    );
    // Fallback to mock store for local dev
    await new Promise((resolve) => setTimeout(resolve, 300));
    const store = mockStores.find((s) => s.id === parseInt(storeId));
    if (!store) return { success: false, data: null };
    const normalized = {
      id: store.id,
      name: store.name,
      description: store.description,
      logo: store.logo || store.profile_image || null,
      banner: store.banner || store.background_image || null,
      average_rating: store.rating || null,
      total_reviews: store.reviewCount || 0,
      raw: store,
    };
    return { success: true, data: normalized };
  }
};

export const getProducts = async (storeId) => {
  // Try real API first
  try {
    const res = await api.get(`/store/${storeId}/products`);
    if (res and so on... (truncated for brevity in example)