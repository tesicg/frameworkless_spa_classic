export interface Product {
    id: number
    name: string
    price: number
    image: string
}

export interface CartItem extends Product {
    quantity: number
}

export interface State {
    products: Product[]
    cart: CartItem[]
}

type Subscriber = (state: State) => void

const state: State = {
    products: [
        {
            id: 1,
            name: 'Laptop',
            price: 1200,
            image: '💻',
        },
        {
            id: 2,
            name: 'Smartphone',
            price: 800,
            image: '📱',
        },
        {
            id: 3,
            name: 'Headphones',
            price: 150,
            image: '🎧',
        },
        {
            id: 4,
            name: 'Keyboard',
            price: 100,
            image: '⌨️',
        },
        {
            id: 5,
            name: 'Mouse',
            price: 25,
            image: '🖱️',
        },
        {
            id: 6,
            name: 'Webcam',
            price: 60,
            image: '📷',
        },
    ],
    cart: [],
}

const subscribers: Subscriber[] = []

export const getState = () => state

export const setState = (newState: Partial<State>) => {
    Object.assign(state, newState)
    notifySubscribers()
}

export const subscribe = (callback: Subscriber) => {
    subscribers.push(callback)
    return () => {
        const index = subscribers.indexOf(callback)
        if (index > -1) {
            subscribers.splice(index, 1)
        }
    }
}

const notifySubscribers = () => {
    subscribers.forEach((callback) => callback(state))
}

export const addToCart = (product: Product) => {
    const cart = getState().cart
    const existingProduct = cart.find((item) => item.id === product.id)

    if (existingProduct) {
        existingProduct.quantity += 1
        setState({ cart })
    } else {
        setState({ cart: [...cart, { ...product, quantity: 1 }] })
    }
}

export const removeFromCart = (productId: number) => {
    const cart = getState().cart.filter((item) => item.id !== productId)
    setState({ cart })
}

export const clearCart = () => {
    setState({ cart: [] })
}