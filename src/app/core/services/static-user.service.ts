import { Injectable, signal } from '@angular/core';

export interface StaticUser {
    id: number;
    username: string;
    email: string;
    role: string;
    avatar: string;
    registeredAt: string;
    twoFactorEnabled: boolean;
    active: boolean;
    personalInfo: {
        firstName: string;
        lastName: string;
        phone: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class StaticUserService {
    private users = signal<StaticUser[]>([
        {
            id: 1,
            username: 'super_admin_01',
            email: 'admin1@example.com',
            role: 'Head_Technical',
            avatar: '',
            registeredAt: '2023-11-15T08:30:00Z',
            twoFactorEnabled: true,
            active: true,
            personalInfo: { firstName: 'Super', lastName: 'Admin', phone: '012345678' }
        },
        {
            id: 2,
            username: 'tech_lead_01',
            email: 'tech1@example.com',
            role: 'Technical',
            avatar: '',
            registeredAt: '2023-12-05T10:15:00Z',
            twoFactorEnabled: true,
            active: true,
            personalInfo: { firstName: 'Tech', lastName: 'Lead', phone: '011223344' }
        },
        {
            id: 3,
            username: 'chair_person',
            email: 'chair@example.com',
            role: 'Chair',
            avatar: '',
            registeredAt: '2024-01-10T09:00:00Z',
            twoFactorEnabled: true,
            active: true,
            personalInfo: { firstName: 'Chair', lastName: 'Person', phone: '099887766' }
        },
        {
            id: 4,
            username: 'trc_member_1',
            email: 'trc1@example.com',
            role: 'TRC Memeber',
            avatar: '',
            registeredAt: '2024-02-15T11:20:00Z',
            twoFactorEnabled: false,
            active: true,
            personalInfo: { firstName: 'TRC', lastName: 'Member', phone: '088776655' }
        },
        {
            id: 5,
            username: 'sys_admin',
            email: 'sysadmin@example.com',
            role: 'Admin',
            avatar: '',
            registeredAt: '2024-03-01T14:45:00Z',
            twoFactorEnabled: true,
            active: true,
            personalInfo: { firstName: 'System', lastName: 'Admin', phone: '077665544' }
        },
        {
            id: 6,
            username: 'inactive_admin',
            email: 'old_admin@example.com',
            role: 'Admin',
            avatar: '',
            registeredAt: '2023-08-20T09:30:00Z',
            twoFactorEnabled: false,
            active: false,
            personalInfo: { firstName: 'Old', lastName: 'Admin', phone: '066554433' }
        },
        {
            id: 7,
            username: 'tech_support_2',
            email: 'tech2@example.com',
            role: 'Technical',
            avatar: '',
            registeredAt: '2024-04-10T16:00:00Z',
            twoFactorEnabled: false,
            active: true,
            personalInfo: { firstName: 'Tech', lastName: 'Support', phone: '055443322' }
        },
        {
            id: 8,
            username: 'head_tech_2',
            email: 'head2@example.com',
            role: 'Head_Technical',
            avatar: '',
            registeredAt: '2024-05-05T08:15:00Z',
            twoFactorEnabled: true,
            active: true,
            personalInfo: { firstName: 'Head', lastName: 'Tech', phone: '044332211' }
        },
        {
            id: 9,
            username: 'trc_member_2',
            email: 'trc2@example.com',
            role: 'TRC Memeber',
            avatar: '',
            registeredAt: '2024-06-12T13:40:00Z',
            twoFactorEnabled: true,
            active: false,
            personalInfo: { firstName: 'TRC', lastName: 'Two', phone: '033221100' }
        },
        {
            id: 10,
            username: 'regular_admin',
            email: 'admin2@example.com',
            role: 'Admin',
            avatar: '',
            registeredAt: '2024-07-25T10:30:00Z',
            twoFactorEnabled: false,
            active: true,
            personalInfo: { firstName: 'Regular', lastName: 'Admin', phone: '022110099' }
        },
        // --- Customers ---
        {
            id: 11, username: 'customer_01', email: 'cust01@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-01T09:00:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Sok', lastName: 'San', phone: '010203040' }
        },
        {
            id: 12, username: 'customer_02', email: 'cust02@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-02T10:15:00Z', twoFactorEnabled: true, active: true, personalInfo: { firstName: 'Sao', lastName: 'Mardy', phone: '011213141' }
        },
        {
            id: 13, username: 'customer_03', email: 'cust03@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-03T11:30:00Z', twoFactorEnabled: false, active: false, personalInfo: { firstName: 'Chea', lastName: 'Vanny', phone: '012223242' }
        },
        {
            id: 14, username: 'customer_04', email: 'cust04@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-04T08:45:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Meas', lastName: 'Sophea', phone: '013233243' }
        },
        {
            id: 15, username: 'customer_05', email: 'cust05@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-05T14:20:00Z', twoFactorEnabled: true, active: true, personalInfo: { firstName: 'Khim', lastName: 'Bora', phone: '014243244' }
        },
        {
            id: 16, username: 'customer_06', email: 'cust06@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-06T15:10:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Ouk', lastName: 'Sreyneth', phone: '015253245' }
        },
        {
            id: 17, username: 'customer_07', email: 'cust07@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-07T09:50:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Lim', lastName: 'Meng', phone: '016263246' }
        },
        {
            id: 18, username: 'customer_08', email: 'cust08@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-08T16:40:00Z', twoFactorEnabled: true, active: false, personalInfo: { firstName: 'Pich', lastName: 'Chan', phone: '017273247' }
        },
        {
            id: 19, username: 'customer_09', email: 'cust09@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-09T10:05:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Ros', lastName: 'Dyna', phone: '018283248' }
        },
        {
            id: 20, username: 'customer_10', email: 'cust10@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-10T11:25:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Say', lastName: 'Kosal', phone: '019293249' }
        },
        {
            id: 21, username: 'customer_11', email: 'cust11@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-11T08:15:00Z', twoFactorEnabled: true, active: true, personalInfo: { firstName: 'Som', lastName: 'Vichea', phone: '020304050' }
        },
        {
            id: 22, username: 'customer_12', email: 'cust12@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-12T13:55:00Z', twoFactorEnabled: false, active: false, personalInfo: { firstName: 'Tann', lastName: 'Sokha', phone: '021314051' }
        },
        {
            id: 23, username: 'customer_13', email: 'cust13@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-13T14:30:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Touch', lastName: 'Raksmy', phone: '022324052' }
        },
        {
            id: 24, username: 'customer_14', email: 'cust14@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-14T09:20:00Z', twoFactorEnabled: true, active: true, personalInfo: { firstName: 'Ung', lastName: 'Phearum', phone: '023334053' }
        },
        {
            id: 25, username: 'customer_15', email: 'cust15@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-15T16:10:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Vong', lastName: 'Sida', phone: '024344054' }
        },
        {
            id: 26, username: 'customer_16', email: 'cust16@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-16T10:45:00Z', twoFactorEnabled: false, active: false, personalInfo: { firstName: 'Yin', lastName: 'Pidor', phone: '025354055' }
        },
        {
            id: 27, username: 'customer_17', email: 'cust17@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-17T11:05:00Z', twoFactorEnabled: true, active: true, personalInfo: { firstName: 'Kong', lastName: 'Serey', phone: '026364056' }
        },
        {
            id: 28, username: 'customer_18', email: 'cust18@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-18T15:35:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Chhorn', lastName: 'Narith', phone: '027374057' }
        },
        {
            id: 29, username: 'customer_19', email: 'cust19@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-19T08:50:00Z', twoFactorEnabled: false, active: true, personalInfo: { firstName: 'Phat', lastName: 'Sovann', phone: '028384058' }
        },
        {
            id: 30, username: 'customer_20', email: 'cust20@example.com', role: 'Customer', avatar: '', registeredAt: '2024-08-20T14:15:00Z', twoFactorEnabled: true, active: false, personalInfo: { firstName: 'Neang', lastName: 'Kallyan', phone: '029394059' }
        }
    ]);

    getUsers() {
        return this.users;
    }

    addUser(user: Omit<StaticUser, 'id'>) {
        const newId = Math.max(...this.users().map(u => u.id), 0) + 1;
        this.users.update(users => [...users, { ...user, id: newId }]);
    }

    updateUser(id: number, updates: Partial<StaticUser>) {
        this.users.update(users =>
            users.map(u => (u.id === id ? { ...u, ...updates } : u))
        );
    }

    deleteUser(id: number) {
        this.users.update(users => users.filter(u => u.id !== id));
    }

    changePassword(id: number, newPassword: string) {
        // Static logic, in a real app this would call an API
        console.log(`Password changed for user ${id}`);
    }

    remove2FA(id: number) {
        this.updateUser(id, { twoFactorEnabled: false });
    }

    changeEmail(id: number, newEmail: string) {
        this.updateUser(id, { email: newEmail });
    }
}
