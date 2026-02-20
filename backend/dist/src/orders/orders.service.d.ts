import { PrismaService } from '../prisma/prisma.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateOrderDto): Promise<{
        items: ({
            product: {
                id: string;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: string;
            quantity: number;
            price: number;
            productId: string;
            orderId: string;
        })[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        total: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    findMyOrders(userId: string): import("@prisma/client").Prisma.PrismaPromise<({
        items: ({
            product: {
                id: string;
                price: number;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: string;
            quantity: number;
            price: number;
            productId: string;
            orderId: string;
        })[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        total: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    })[]>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            id: string;
            name: string;
            email: string;
        };
        items: ({
            product: {
                id: string;
                name: string;
            };
        } & {
            id: string;
            quantity: number;
            price: number;
            productId: string;
            orderId: string;
        })[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        total: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    })[]>;
    updateStatus(id: string, status: string): Promise<{
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        total: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
}
