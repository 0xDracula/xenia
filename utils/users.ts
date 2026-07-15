import type { WebClient } from '@slack/web-api';
import type { PrismaClient } from '../generated/prisma/client.js';

export async function upsertUser(client: WebClient, prisma: PrismaClient, userId: string) {
    const info = await client.users.info({ user: userId });
    const displayName = info.user?.profile?.display_name || info.user?.real_name || null;
    const isBot = info.user?.is_bot ?? false;

    return prisma.user.upsert({
        where: { id: userId },
        update: { displayName, isBot },
        create: { id: userId, displayName, isBot },
    });
}
