import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { toast } from "@/hooks/use-toast";

export type CartItem = {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  weightOption: string;
  imageUrl: string;
};

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, weightOption: string) => void;
  updateQuantity: (productId: number, weightOption: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("ssj_cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("ssj_cart", JSON.stringify(items));
  }, [items]);

  const addItem = (newItem: CartItem) => {
    setItems((currentItems) => {
      const existingIndex = currentItems.findIndex(
        (i) => i.productId === newItem.productId && i.weightOption === newItem.weightOption
      );

      if (existingIndex > -1) {
        const updated = [...currentItems];
        updated[existingIndex].quantity += newItem.quantity;
        toast({
          title: "Added to Cart",
          description: `Increased quantity of ${newItem.productName}.`,
        });
        return updated;
      }
      
      toast({
        title: "Added to Cart",
        description: `${newItem.productName} has been added to your cart.`,
      });
      return [...currentItems, newItem];
    });
  };

  const removeItem = (productId: number, weightOption: string) => {
    setItems((current) => current.filter(
      (i) => !(i.productId === productId && i.weightOption === weightOption)
    ));
  };

  const updateQuantity = (productId: number, weightOption: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId, weightOption);
      return;
    }
    setItems((current) =>
      current.map((i) =>
        i.productId === productId && i.weightOption === weightOption
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 50; // Free shipping over ₹500
  const total = subtotal + shipping;
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        shipping,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
