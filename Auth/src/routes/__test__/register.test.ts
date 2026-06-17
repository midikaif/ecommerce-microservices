import request from "supertest";
import app from "../../app";
import UserModel from "../../models/user.model";

describe("POST /api/auth/register", () => {
    const validUser = {
        username: "testuser",
        email: "testuser@test.com",
        password: "password123",
        fullName: {
            firstName: "Test",
            lastName: "User"
        }
    }

    it('returns a 201 on successful signup', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send(validUser)
            .expect(201);

        expect(response.body.user).toBeDefined();
        expect(response.body.user.email).toEqual(validUser.email);

        const savedUser = await UserModel.findOne({ email: validUser.email });
        expect(savedUser).not.toBeNull();
    });

    it('return a 400 with an invalid email', async () => {
        await request(app)
            .post('/api/auth/register')
            .send({
                ...validUser,
                email: "invalid-email"
            })
            .expect(400);
    })

    it('return a 400 with missing required fields', async () => {
        await request(app)
            .post('/api/auth/register')
            .send({
                email: "testuser@test.com",
                password: "password123",
            })
            .expect(400);
    });

    it('disallows duplicate emails (B-Tree index reinforcement)', async () => {
        await request(app)
            .post('/api/auth/register')
            .send(validUser)
            .expect(201);

        await request(app)
            .post('/api/auth/register')
            .send(validUser)
            .expect(400);
    });

    it('does not return the password in the response', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send(validUser)
            .expect(201);

        expect(response.body.user.password).toBeUndefined();
    });
});