type DeliveryMethod = "pickup" | "courier";

interface Order {
    title: string;
    price: number;
    quantity: number;
    deliveryMethod: DeliveryMethod;
    urgent: boolean;
}

function calculateOrder(order: Order) {
    const subtotal = order.price * order.quantity;
    const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
    const urgencyCost = order.urgent ? 500 : 0;
    const total = subtotal + deliveryCost + urgencyCost;

    return { subtotal, deliveryCost, urgencyCost, total };
}

function validateOrder(order: Order): string | null {
    if (order.title.trim() === "") {
        return "название товара не должно быть пустым";
    }

    if (!Number.isFinite(order.price) || order.price < 0) {
        return "цена должна быть неотрицательным конечным числом";
    }

    if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
        return "количество должно быть целым числом больше 0";
    }

    return null;
}

function printOrder(order: Order): void {
    const error = validateOrder(order);

    if (error !== null) {
        console.log(`Ошибка заказа «${order.title}»: ${error}`);
        return;
    }

    const { subtotal, deliveryCost, urgencyCost, total } = calculateOrder(order);
    console.log(
        `${order.title} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyCost} | итого: ${total}`
    );
}

const orders: Order[] = [
    {
        title: "Набор стикеров",
        price: 250,
        quantity: 4,
        deliveryMethod: "pickup",
        urgent: false
    },
    {
        title: "Футболка",
        price: 1200,
        quantity: 2,
        deliveryMethod: "courier",
        urgent: true
    },
    {
        title: "Значок",
        price: 150,
        quantity: 0,
        deliveryMethod: "pickup",
        urgent: false
    },
    {
        title: "Плакат",
        price: -100,
        quantity: 1,
        deliveryMethod: "courier",
        urgent: false
    }
];

for (const order of orders) {
    printOrder(order);
}
