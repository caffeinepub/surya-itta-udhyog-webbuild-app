import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Result = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export type Time = bigint;
export interface Order {
    desireableness: number;
    polygons: number;
    volume: number;
    triangles: number;
    details: string;
    phone: string;
}
export interface Comment {
    userName: string;
    comment: string;
    timestamp: Time;
}
export interface backendInterface {
    getAllComments(): Promise<Array<Comment>>;
    getComments(limit: number): Promise<Array<Comment>>;
    getLastComment(): Promise<Comment | null>;
    getOrder(phone: string): Promise<Order | null>;
    storeComment(userName: string, comment: string): Promise<void>;
    storeOrder(polygons: number, triangles: number, volume: number, price: number, phone: string, details: string): Promise<Result>;
}
