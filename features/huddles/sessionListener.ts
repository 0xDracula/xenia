import { getPrisma } from '../../utils/index.js';

async function sessionListener({ event }: any) {
    const user = event?.user;
    if (!user?.id) return;

    const huddleState = user.profile?.huddle_state;
    const callId = user.profile?.huddle_state_call_id;

    const prisma = getPrisma();

    if (huddleState === 'in_a_huddle' && callId) {
        const huddle = await prisma.huddle.findUnique({ where: { id: callId } });
        if (!huddle) return;

        const existingOpenSession = await prisma.huddleParticipant.findFirst({
            where: { huddleId: callId, userId: user.id, leftAt: null },
        });
        if (existingOpenSession) return;

        await prisma.huddleParticipant.create({
            data: {
                huddleId: callId,
                userId: user.id,
                joinedAt: new Date(),
            },
        });
        return;
    }

    const openSession = await prisma.huddleParticipant.findFirst({
        where: { userId: user.id, leftAt: null },
        orderBy: { joinedAt: 'desc' },
    });
    if (!openSession) return;

    await prisma.huddleParticipant.update({
        where: { id: openSession.id },
        data: { leftAt: new Date() },
    });

    const stillOpen = await prisma.huddleParticipant.count({
        where: { huddleId: openSession.huddleId, leftAt: null },
    });

    if (stillOpen === 0) {
        await prisma.huddle.update({
            where: { id: openSession.huddleId },
            data: { endedAt: new Date() },
        });
    }
}

export default sessionListener;
