
import dotenv from "dotenv";
dotenv.config();

import request from "supertest";
import mongoose from "mongoose";

import app from "../server.js";
import User from "../models/User.js";

beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
});

afterEach(async () => {
    await User.deleteMany({});
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe("Authentication API", () => {

    test("should register a new user", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Registration successful");
        expect(response.body.user.email).toBe("rahul@gmail.com");

        const user = await User.findOne({ email: "rahul@gmail.com" });

        expect(user).not.toBeNull();
        expect(user.password).not.toBe("Rahul@123");

    });

    test("should reject registration without password", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com"
            });

        expect(response.statusCode).toBe(400);

    });

    test("should reject duplicate email", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Another Rahul",
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });
        expect(response.statusCode).toBe(409);
    });

    test("should login with correct credentials", async () => {

        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Login successful");
        expect(response.headers["set-cookie"]).toBeDefined();
        expect(response.headers["set-cookie"].join(";")).toMatch(/HttpOnly/i);

    });

    test("should reject incorrect password", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com",
                password: "Rahul@123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "rahul@gmail.com",
                password: "wrongpassword"
            });

        expect(response.statusCode).toBe(401);
    });
});
