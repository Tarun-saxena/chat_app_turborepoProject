import { Router } from "express";
import * as z from "zod";
import { prisma } from "@repo/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router();

const signupSchema = z.object({
    username: z
        .string()
        .min(3, "username must be at 3 characters")
        .max(20, "username canot exceed 20 character")
        .regex(/^[a-zA-Z0-9_]+$/, {
            message:
                "Username can only contain letters, numbers and underscores",
        }),

    email: z.string()
        .email(),

    password: z
        .string()
        .min(6, "Password must be at least 6 characters"),


});

const signinSchema = z.object({
    email: z.string().email(),
    password: z
        .string()

})


router.post("/signup", async (req, res) => {
    try {
        const body = signupSchema.parse(req.body);

        const existingEmail = await prisma.user.findUnique({
            where:{email: body.email,}
        });

        if (existingEmail) {
            return res.status(409).json({
                message: "Email already registered",
            });
        }


        const existingUsername = await prisma.user.findUnique({
            where: {
                username: body.username,
            },
        });

        if (existingUsername) {
            return res.status(409).json({
                message: "Username already taken",
            });
        }

        const hashedPassword = await bcrypt.hash(body.password, 10);

        const user = await prisma.user.create({
            data: {
                username: body.username,
                email: body.email,
                password: hashedPassword,
            },
        });

        const token = jwt.sign(
    {
        userId: user.id,
        username:user.username
    },
    process.env.JWT_SECRET!
);

        res.status(201).json({
            message: "Account created successfully",
             token,

            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (e) {
        if (e instanceof z.ZodError) {
            return res.status(400).json({
                errors: e.issues,
            })
        };


        console.error(e);

        res.status(500).json({
            message: "Internal server error",
        });

    }


});


router.post("/signin",async (req, res) => {
    try {
        const body = signinSchema.parse(req.body);

        const user = await prisma.user.findUnique({
            where: {
                email: body.email,
            },
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            body.password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign({
            userId:user.id,
            username:user.username
        },process.env.JWT_SECRET!);

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({
                errors: error.issues,
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error",
        });
    }


});


export default router;