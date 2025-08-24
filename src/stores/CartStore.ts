import {persist, createJSONStorage} from 'zustand/middleware'

import { CartStoreActionsType, CartSToreStateType } from '@/Types'
import { create } from 'zustand'
import { stat } from 'fs'

const useCartStore = create<CartSToreStateType & CartStoreActionsType>()(
    persist(
        (set) => ({
            cart: [] ,
            hasHydrated:false,
            addToCart: (product) => set((state) =>{
                const existingindex = state.cart.findIndex(p=> 
                    p.id === product.id && 
                    p.selectedsize === product.selectedsize &&
                    p.selectedcolor === product.selectedcolor
                    
                )


                if(
                    existingindex !==-1
                ){
                    const updatedCart = [...state.cart]
                    updatedCart[existingindex].quantity += product.quantity||1
                    return { cart: updatedCart }
                }
                return{
                     cart:[
                        ...state.cart,
                        {
                            ...product,
                            quantity: product.quantity || 1,
                            selectedcolor: product.selectedcolor,

                            selectedsize: product.selectedsize,
                        }
                     ]
                }
            }),
            removefromcart: (product) => set((state) => ({ cart: state.cart.filter((p)=> !(
                p.id === product.id && 
                p.selectedsize === product.selectedsize &&
                p.selectedcolor === product.selectedcolor
            )) })),
            clearCart: () => set(() => ({ cart:[] }))
        }),
        {
            name: "cart-storage",
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage:()=>(state)=>{
                if(state){
                    state.hasHydrated        = true
                }
            }
        }
    )
)

export default useCartStore