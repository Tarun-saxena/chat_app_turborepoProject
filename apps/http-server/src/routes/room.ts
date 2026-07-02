import { Router } from "express";
import authMiddleware from "../middleware/auth.js"
import crypto from "crypto";
import { prisma } from "@repo/db";

const router = Router();

router.post("/room", authMiddleware, async (req, res) => {
    try {
        const roomId = crypto.randomUUID().split("-")[0] ?? crypto.randomUUID();

        const room = await prisma.room.create({
            data: {
                roomId: roomId
            }
        });

        res.json({
            roomId: room.roomId
        });
    } catch (e) {
        console.log(e);

        res.json({
            message: "error in room creation"
        })
    }


});

export default router;