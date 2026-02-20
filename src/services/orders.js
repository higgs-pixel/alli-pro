import { mockOrders } from '../utils/mockOrders';

// Simulate a database
let orders = [...mockOrders];

export const getSellerOrders = async (sellerId) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return orders.filter(order => order.sellerId === sellerId);
};

export const getCustomerOrders = async (customerId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return orders.filter(order => order.customerId === customerId);
};

export const updateOrderStatus = async (orderId, newStatus) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex > -1) {
        const updatedOrder = {
            ...orders[orderIndex],
            status: newStatus,
            timeline: [
                ...orders[orderIndex].timeline,
                { status: newStatus, date: new Date().toLocaleString() }
            ]
        };
        orders[orderIndex] = updatedOrder;
        return updatedOrder;
    }
    throw new Error("Order not found");
};

export const getOrderById = async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return orders.find(o => o.id === orderId);
};
