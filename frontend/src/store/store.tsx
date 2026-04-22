import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from "react";
import axios from "axios";
import { io, Socket } from "socket.io-client";

export type Category = "books" | "gadgets" | "notes" | "other";
export type Condition = "new" | "good" | "fair";
export type ListingStatus = "available" | "sold" | "pending";

export interface User {
  id: string;
  name: string;
  email: string;
  campus: string;
  city: string;
  profileImage: string;
  rating: number;
  totalReviews: number;
}

export interface Listing {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: Condition;
  images: string[];
  location: string;
  status: ListingStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  messages: Message[];
}

export interface Review {
  id: string;
  reviewerId: string;
  sellerId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  listingId: string;
  listingTitle: string;
  listingImage: string;
  sellerId: string;
  sellerName: string;
  buyerId: string;
  buyerName: string;
  price: number;
  status: 'completed' | 'disputed';
  date: string;
}

interface StoreState {
  currentUser: User | null;
  users: User[];
  listings: Listing[];
  chats: Chat[];
  reviews: Review[];
  transactions: Transaction[];
  wishlist: string[];
  onlineUsers: string[];
  typingUsers: Record<string, string[]>;
  unreadChats: string[];
  token: string | null;
}

interface StoreContextValue extends StoreState {
  register: (data: any) => Promise<{ ok: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  createListing: (data: any) => Promise<Listing | undefined>;
  getOrCreateChat: (listingId: string, buyerId: string) => Promise<Chat>;
  sendMessage: (chatId: string, text: string) => void;
  sendTyping: (chatId: string, isTyping: boolean) => void;
  getUser: (id: string) => User | undefined;
  getListing: (id: string) => Listing | undefined;
  updateProfile: (patch: Partial<User> | FormData) => Promise<void>;
  updateListing: (id: string, patch: Partial<Listing>) => void;
  deleteListing: (id: string) => Promise<void>;
  markSold: (listingId: string, buyerEmail: string) => Promise<Transaction | null>;
  addReview: (data: any) => Promise<any>;
  fetchListings: (params?: any) => Promise<void>;
  fetchReviews: (sellerId: string) => Promise<void>;
  fetchTransactions: () => Promise<void>;
  toggleWishlist: (listingId: string) => void;
  isWishlisted: (listingId: string) => boolean;
  clearUnread: (chatId: string) => void;
}

const api = axios.create({ baseURL: "http://localhost:5000/api" });

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>({
    currentUser: null,
    users: [],
    listings: [],
    chats: [],
    reviews: [],
    transactions: [],
    wishlist: typeof window !== "undefined" ? JSON.parse(localStorage.getItem("localmart_wishlist") || "[]") : [],
    onlineUsers: [],
    typingUsers: {},
    unreadChats: [],
    token: null,
  });

  const socketRef = useRef<Socket | null>(null);
  // stateRef gives synchronous access to current state outside setState updaters
  // This is critical: socket.io side effects MUST NOT be inside setState updaters
  // because React StrictMode calls updaters TWICE in development, doubling socket emits.
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const raw = localStorage.getItem("localmart_auth");
    if (raw) {
      try {
        const { user, token } = JSON.parse(raw);
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        setState((s) => ({ ...s, currentUser: user, token }));
        // Pre-fetch transactions for logged-in user
        api.get("/transactions").then((res) => {
          const txList = res.data.map((t: any) => ({
            id: t._id,
            listingId: t.listingId?._id || t.listingId || "",
            listingTitle: t.listingId?.title || "Unknown Listing",
            listingImage: t.listingId?.images?.[0] || "",
            sellerId: t.sellerId?._id || t.sellerId || "",
            sellerName: t.sellerId?.name || "Unknown",
            buyerId: t.buyerId?._id || t.buyerId || "",
            buyerName: t.buyerId?.name || "Unknown",
            price: t.price,
            status: t.status || "completed",
            date: t.createdAt
          }));
          setState(s => ({ ...s, transactions: txList }));
        }).catch(() => {});
      } catch {}
    }
    
    // Fetch listings
    api.get("/listings").then((res) => {
      const data = res.data;
      const listingsData: Listing[] = [];
      const usersMap = new Map<string, User>();

      data.forEach((l: any) => {
        listingsData.push({
          id: l._id,
          sellerId: l.sellerId?._id || "",
          title: l.title,
          description: l.description,
          price: l.price,
          category: l.category || "other",
          condition: l.condition || "good",
          images: l.images || [],
          location: l.location || "",
          status: l.status || "available",
          createdAt: l.createdAt,
        });

        if (l.sellerId && l.sellerId._id && !usersMap.has(l.sellerId._id)) {
          usersMap.set(l.sellerId._id, {
            id: l.sellerId._id,
            name: l.sellerId.name || "Unknown",
            email: "",
            campus: l.sellerId.campus || "",
            city: l.sellerId.city || "",
            profileImage: l.sellerId.profilePicture || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback",
            rating: l.sellerId.rating || 0,
            totalReviews: l.sellerId.totalReviews || 0,
          });
        }
      });

      setState((s) => {
        const newUsers = [...s.users];
        for (const u of usersMap.values()) {
          if (!newUsers.find(x => x.id === u.id)) newUsers.push(u);
        }
        return { ...s, listings: listingsData, users: newUsers };
      });
    }).catch(console.error);

    // Fetch Chats globally — reuse `raw` already read above
    let currentUserData: User | null = null;
    if (raw) {
      try { currentUserData = JSON.parse(raw).user; } catch {}
    }

    if (currentUserData) {
      api.get("/chats").then(res => {
        const chatsData: Chat[] = res.data.map((data: any) => ({
          id: data._id,
          listingId: data.listingId,
          buyerId: data.buyerId,
          sellerId: data.sellerId,
          messages: data.messages ? data.messages.map((m: any) => ({
            id: m._id || Math.random().toString(),
            sender: m.senderId?._id || m.senderId,
            text: m.text,
            timestamp: m.timestamp
          })) : []
        }));
        setState(s => ({ ...s, chats: chatsData }));
      }).catch(() => {});
    }

    socketRef.current = io("http://localhost:5000");

    socketRef.current.on("connect", () => {
      if (currentUserData) {
        socketRef.current?.emit("userOnline", currentUserData.id);
      }
    });

    socketRef.current.on("receiveMessage", (msgData: any) => {
      setState((s) => {
        if (!s.currentUser) return s;

        // Skip messages WE sent — already added optimistically in sendMessage
        if (msgData.senderId === s.currentUser.id) return s;

        // If the chat doesn't exist in local state yet (e.g. seller
        // receiving first message), fetch it from the API and add it
        const existingChat = s.chats.find(c => c.id === msgData.chatId);
        if (!existingChat) {
          // Fetch asynchronously, then re-setState — don't block here
          api.get(`/chats/${msgData.chatId}`).then((res: any) => {
            const data = res.data;
            const newChat: Chat = {
              id: data._id,
              listingId: data.listingId,
              buyerId: data.buyerId,
              sellerId: data.sellerId,
              messages: data.messages ? data.messages.map((m: any) => ({
                id: m._id || Math.random().toString(),
                sender: m.senderId?._id || m.senderId,
                text: m.text,
                timestamp: m.timestamp
              })) : []
            };
            setState(prev => ({
              ...prev,
              unreadChats: [...new Set([...prev.unreadChats, msgData.chatId])],
              chats: [...prev.chats.filter(c => c.id !== newChat.id), newChat]
            }));
          }).catch(() => {});
          return s; // Will update after fetch completes
        }

        return {
          ...s,
          unreadChats: [...new Set([...s.unreadChats, msgData.chatId])],
          chats: s.chats.map((c) => {
            if (c.id !== msgData.chatId) return c;
            return {
              ...c,
              messages: [...c.messages, {
                id: Math.random().toString(),
                sender: msgData.senderId,
                text: msgData.text,
                timestamp: msgData.timestamp
              }]
            };
          })
        };
      });
    });

    socketRef.current.on("userOnline", (userId: string) => {
      setState(s => ({ ...s, onlineUsers: [...new Set([...s.onlineUsers, userId])] }));
    });

    socketRef.current.on("userOffline", (userId: string) => {
      setState(s => ({ ...s, onlineUsers: s.onlineUsers.filter(id => id !== userId) }));
    });

    socketRef.current.on("onlineUsers", (users: string[]) => {
      setState(s => ({ ...s, onlineUsers: users }));
    });

    socketRef.current.on("typing", ({ chatId, userId }: { chatId: string; userId: string }) => {
      setState(s => ({
        ...s,
        typingUsers: {
          ...s.typingUsers,
          [chatId]: [...new Set([...(s.typingUsers[chatId] || []), userId])]
        }
      }));
    });

    socketRef.current.on("stopTyping", ({ chatId, userId }: { chatId: string; userId: string }) => {
      setState(s => ({
        ...s,
        typingUsers: {
          ...s.typingUsers,
          [chatId]: (s.typingUsers[chatId] || []).filter(id => id !== userId)
        }
      }));
    });

    return () => {
      socketRef.current?.emit("userOffline");
      socketRef.current?.disconnect();
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const data = res.data;
      const user: User = {
        id: data._id,
        name: data.name,
        email: data.email,
        campus: data.campus,
        city: data.city || "",
        profileImage: data.profileImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback",
        rating: data.rating || 0,
        totalReviews: data.totalReviews || 0,
      };
      localStorage.setItem("localmart_auth", JSON.stringify({ user, token: data.token }));
      api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
      setState((s) => ({
        ...s,
        currentUser: user,
        token: data.token,
        users: [...s.users.filter((u) => u.id !== user.id), user]
      }));
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err.response?.data?.message || err.message };
    }
  }, []);

  const register = useCallback(async (form: any) => {
    try {
      const res = await api.post("/auth/register", form);
      const data = res.data;
      const user: User = {
        id: data._id,
        name: data.name,
        email: data.email,
        campus: data.campus,
        city: data.city || "",
        profileImage: data.profileImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback",
        rating: data.rating || 0,
        totalReviews: data.totalReviews || 0,
      };
      localStorage.setItem("localmart_auth", JSON.stringify({ user, token: data.token }));
      api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
      setState((s) => ({
        ...s,
        currentUser: user,
        token: data.token,
        users: [...s.users.filter((u) => u.id !== user.id), user]
      }));
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err.response?.data?.message || err.message };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("localmart_auth");
    delete api.defaults.headers.common["Authorization"];
    setState((s) => ({ ...s, currentUser: null, token: null }));
  }, []);

  const createListing = useCallback(async (formData: any) => {
    try {
      const res = await api.post("/listings", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const l = res.data;
      const listingData: Listing = {
        id: l._id,
        sellerId: l.sellerId || state.currentUser!.id,
        title: l.title,
        description: l.description,
        price: l.price,
        category: l.category || "other",
        condition: l.condition || "good",
        images: l.images || [],
        location: l.location || "",
        status: l.status || "available",
        createdAt: l.createdAt,
      };
      setState((s) => ({ ...s, listings: [listingData, ...s.listings] }));
      return listingData;
    } catch (err) {
      console.error("Listing error", err);
      throw err;
    }
  }, [state.currentUser]);

  const deleteListing = useCallback(async (id: string) => {
    try {
      await api.delete(`/listings/${id}`);
      setState((s) => ({ ...s, listings: s.listings.filter((l) => l.id !== id) }));
    } catch (e) { throw e; }
  }, []);

  const getOrCreateChat = useCallback(async (listingId: string, buyerId: string) => {
    // Look up the listing to get sellerId
    const listingRes = await api.get(`/listings/${listingId}`);
    const listingData = listingRes.data;
    const sellerId = listingData?.sellerId?._id || listingData?.sellerId || "";

    const res = await api.post(`/chats`, { listingId, sellerId });
    const data = res.data;

    const c: Chat = {
      id: data._id,
      listingId,
      buyerId,
      sellerId,
      messages: data.messages ? data.messages.map((m: any) => ({
        id: m._id || Math.random().toString(),
        sender: m.senderId?._id || m.senderId,
        text: m.text,
        timestamp: m.timestamp
      })) : []
    };
    setState((s) => ({ ...s, chats: [...s.chats.filter(x => x.id !== c.id), c] }));
    return c;
  }, []);

  const sendMessage = useCallback((chatId: string, text: string) => {
    // Read state synchronously via ref — DO NOT use setState updater for side effects
    // React StrictMode calls setState updaters TWICE, which would double-emit the socket event
    const s = stateRef.current;
    const chat = s.chats.find(c => c.id === chatId);
    if (!chat || !s.currentUser) return;

    // Emit to socket ONCE (outside setState)
    socketRef.current?.emit("sendMessage", {
      chatId: chat.id,
      senderId: s.currentUser.id,
      text
    });

    // Optimistically add to local state (pure update — no side effects)
    const newMsg = {
      id: `optimistic_${Date.now()}`,
      sender: s.currentUser.id,
      text,
      timestamp: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      chats: prev.chats.map(c =>
        c.id === chatId ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    }));
  }, []);

  const sendTyping = useCallback((chatId: string, isTyping: boolean) => {
    // Also moved outside setState — typing emits should not be doubled
    const s = stateRef.current;
    const chat = s.chats.find(c => c.id === chatId);
    if (!chat || !s.currentUser) return;
    const recipientId = s.currentUser.id === chat.buyerId ? chat.sellerId : chat.buyerId;
    socketRef.current?.emit(isTyping ? "typing" : "stopTyping", {
      chatId: chat.id,
      userId: s.currentUser.id,
      recipientId
    });
  }, []);

  const toggleWishlist = useCallback((listingId: string) => {
    setState(s => {
      const exists = s.wishlist.includes(listingId);
      const newList = exists
        ? s.wishlist.filter(id => id !== listingId)
        : [...s.wishlist, listingId];
      localStorage.setItem("localmart_wishlist", JSON.stringify(newList));
      return { ...s, wishlist: newList };
    });
  }, []);

  const isWishlisted = useCallback((listingId: string) => {
    return state.wishlist.includes(listingId);
  }, [state.wishlist]);

  const clearUnread = useCallback((chatId: string) => {
    setState(s => ({ ...s, unreadChats: s.unreadChats.filter(id => id !== chatId) }));
  }, []);

  const getUser = useCallback((id: string) => state.users.find((u) => u.id === id), [state.users]);
  const getListing = useCallback((id: string) => state.listings.find((l) => l.id === id), [state.listings]);

  const updateProfile = useCallback(async (patch: Partial<User> | FormData) => {
    try {
      let isFormData = patch instanceof FormData;
      let headers = isFormData ? { "Content-Type": "multipart/form-data" } : {};
      const res = await api.put("/auth/profile", patch, { headers });
      const data = res.data;
      const updatedUser: User = {
        ...state.currentUser!,
        name: data.name,
        campus: data.campus,
        city: data.city || "",
        profileImage: data.profileImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback",
        rating: data.rating || 0,
        totalReviews: data.totalReviews || 0,
      };
      localStorage.setItem("localmart_auth", JSON.stringify({ user: updatedUser, token: state.token }));
      setState((s) => ({
        ...s,
        currentUser: updatedUser,
        users: [...s.users.filter(u => u.id !== updatedUser.id), updatedUser]
      }));
    } catch (err) {
      console.error(err);
      throw err;
    }
  }, [state.currentUser, state.token]);
  
  const updateListing = useCallback((x: any, y: any) => {}, []);

  const markSold = useCallback(async (listingId: string, buyerEmail: string): Promise<Transaction | null> => {
    try {
      const res = await api.post("/transactions", { listingId, buyerEmail });
      const t = res.data;
      const tx: Transaction = {
        id: t._id,
        listingId: t.listingId?._id || t.listingId,
        listingTitle: t.listingId?.title || "",
        listingImage: t.listingId?.images?.[0] || "",
        sellerId: t.sellerId?._id || t.sellerId,
        sellerName: t.sellerId?.name || "",
        buyerId: t.buyerId?._id || t.buyerId,
        buyerName: t.buyerId?.name || "",
        price: t.price,
        status: t.status || "completed",
        date: t.createdAt
      };
      // Update listing status locally to "sold"
      setState(s => ({
        ...s,
        transactions: [tx, ...s.transactions],
        listings: s.listings.map(l => l.id === listingId ? { ...l, status: "sold" as const } : l)
      }));
      return tx;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Failed to mark as sold");
    }
  }, []);

  const addReview = useCallback(async (data: any) => {
    try {
      const res = await api.post("/reviews", data);
      // Fetch fresh reviews maybe or just rely on local state refresh
      return res.data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }, []);

  const fetchListings = useCallback(async (params?: any) => {
    try {
      const res = await api.get("/listings", { params });
      const data = res.data;
      const listingsData: Listing[] = [];
      data.forEach((l: any) => {
        listingsData.push({
          id: l._id,
          sellerId: l.sellerId?._id || "",
          title: l.title,
          description: l.description,
          price: l.price,
          category: l.category || "other",
          condition: l.condition || "good",
          images: l.images || [],
          location: l.location || "",
          status: l.status || "available",
          createdAt: l.createdAt,
        });
      });
      setState(s => ({ ...s, listings: listingsData }));
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchTransactions = useCallback(async () => {
    try {
      const res = await api.get("/transactions");
      const data = res.data;
      const txList: Transaction[] = data.map((t: any) => ({
        id: t._id,
        listingId: t.listingId?._id || t.listingId || "",
        listingTitle: t.listingId?.title || "Unknown Listing",
        listingImage: t.listingId?.images?.[0] || "",
        sellerId: t.sellerId?._id || t.sellerId || "",
        sellerName: t.sellerId?.name || "Unknown",
        buyerId: t.buyerId?._id || t.buyerId || "",
        buyerName: t.buyerId?.name || "Unknown",
        price: t.price,
        status: t.status || "completed",
        date: t.createdAt
      }));
      setState(s => ({ ...s, transactions: txList }));
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchReviews = useCallback(async (sellerId: string) => {
    try {
      const res = await api.get(`/reviews/${sellerId}`);
      const data = res.data;
      const reviewsData: Review[] = data.map((r: any) => ({
        id: r._id,
        reviewerId: r.reviewerId?._id || "",
        sellerId: r.sellerId || "",
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt
      }));
      
      const newUsers = new Map<string, User>();
      data.forEach((r: any) => {
        if (r.reviewerId) {
          const id = r.reviewerId._id;
          newUsers.set(id, {
            id: id,
            name: r.reviewerId.name || "Unknown",
            email: "",
            campus: r.reviewerId.campus || "",
            city: r.reviewerId.city || "",
            profileImage: r.reviewerId.profilePicture || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback",
            rating: r.reviewerId.rating || 0,
            totalReviews: r.reviewerId.totalReviews || 0,
          });
        }
      });

      setState(s => {
        const u = [...s.users];
        for (const user of newUsers.values()) {
          if (!u.find(x => x.id === user.id)) u.push(user);
        }
        return { 
          ...s, 
          users: u,
          reviews: [...s.reviews.filter(rv => rv.sellerId !== sellerId), ...reviewsData] 
        };
      });
    } catch (err) {
      console.error(err);
    }
  }, []);

  const value = useMemo(() => ({
    ...state,
    register, login, logout, createListing, updateProfile, updateListing, deleteListing,
    getOrCreateChat, sendMessage, sendTyping, markSold, addReview, getUser, getListing,
    fetchListings, fetchReviews, fetchTransactions, toggleWishlist, isWishlisted, clearUnread
  }), [state, register, login, logout, createListing, updateProfile, updateListing, deleteListing,
    getOrCreateChat, sendMessage, sendTyping, markSold, addReview, getUser, getListing,
    fetchListings, fetchReviews, fetchTransactions, toggleWishlist, isWishlisted, clearUnread]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
