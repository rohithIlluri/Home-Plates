export type UserLocation = {
  zipCode: string;
  city?: string;
  geohash?: string;
};

export type ProducerProfile = {
  averageRating?: number;
  totalReviews?: number;
  bio?: string;
};

export type AppUser = {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  location?: UserLocation;
  producerProfile?: ProducerProfile;
  createdAt?: string;
};

export type Listing = {
  listingId: string;
  producerId: string;
  producerName: string;
  producerPhotoURL?: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrls: string[];
  pickupDetails: string;
  status: "active" | "sold" | "deleted";
  location?: Pick<UserLocation, "zipCode" | "geohash">;
  createdAt?: string;
  updatedAt?: string;
};

export type ChatMessage = {
  senderId: string;
  text: string;
  timestamp: string;
};

export type ChatThread = {
  chatId: string;
  listingId: string;
  participants: [string, string];
  messages: ChatMessage[];
};


