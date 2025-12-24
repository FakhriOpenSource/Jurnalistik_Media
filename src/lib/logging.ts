import ActivityLog from '@/models/ActivityLog';

export async function logActivity({
    adminId,
    action,
    targetType,
    targetId,
    description
}: {
    adminId: string;
    action: string;
    targetType: 'user' | 'work' | 'auth';
    targetId?: string;
    description: string;
}) {
    try {
        await ActivityLog.create({
            adminId,
            action,
            targetType,
            targetId,
            description
        });
    } catch (error) {
        console.error('Failed to log activity:', error);
    }
}
