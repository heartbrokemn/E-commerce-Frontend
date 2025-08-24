import z from "zod";

export type productType = {
    id:string | number;
    name: string;
    shortDescription: string;
     description: string;
    price: number;
    sizes: string[];
    colors: string[];
    images: Record<string, string>;
    Quantity?:number;
}

export type ProductsType = productType[]

 export  type  CartItemType= productType &{

          quantity: number;
        selectedsize: string;
        selectedcolor: string;


 }
 export type CartItemsType = CartItemType[]


 export  const shippingFormSchema = z.object({
    name:z.string().min(1, "Name is required"),
    email:z.email().min(1, "Email is required"),
    phone:z.string().min(11, "Write a complete phone number"),
    address:z.string().min(1, "Address is required"),
    city:z.string().min(1, "City is required"),
 })

export type  shippingFormInput =  z.infer<typeof shippingFormSchema>



 export  const PaymentFormSchema = z.object({
    cardholder:z.string().min(1, "cardholder is required"),
    cardNumber:z.string().min(16, "cardNumber is required").max(16, "cardNumber is required"),
    expirationDate:z.string().regex(/^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/, "Expiration date is required"),
    cvv:z.string().min(3, "cvv is required").max(3, "cvv is required"),
    
 })

export type  PaymentFormInput =  z.infer<typeof PaymentFormSchema>



export type CartSToreStateType = {
    cart:CartItemsType
    hasHydrated:boolean;
}

export type CartStoreActionsType = {
    addToCart: (product: CartItemType) => void;
    removefromcart: (product: CartItemType) => void;
    clearCart: () => void;
}