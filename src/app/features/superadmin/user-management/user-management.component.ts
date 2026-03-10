import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { StaticUserService, StaticUser } from '../../../core/services/static-user.service';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseFilterComponent } from '../../../shared/components/base-filter/base-filter.component';
import { BaseInputComponent } from '../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../shared/components/base-select-option/base-select-option.component';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';
import { StatusCellRendererComponent } from '../../../shared/components/status-cell-renderer/status-cell-renderer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-user-management',
    standalone: true,
    imports: [CommonModule, BaseButtonComponent, BaseModalComponent, BaseTableComponent, BaseFilterComponent, BaseInputComponent, BaseSelectOptionComponent, BaseStatCardComponent, FormsModule],
    templateUrl: './user-management.component.html',
    styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
    authStore = inject(AuthService);
    userService = inject(StaticUserService);

    users = this.userService.getUsers();

    // Stats
    totalUsers = computed(() => this.users().length);
    activeUsers = computed(() => this.users().filter(u => u.active).length);
    inactiveUsers = computed(() => this.users().filter(u => !u.active).length);
    systemRoles = computed(() => this.roles.length);

    // Modals state
    showCreateModal = signal(false);
    showPasswordModal = signal(false);
    showPersonalInfoModal = signal(false);
    showEmailModal = signal(false);
    showRoleModal = signal(false);

    selectedUser = signal<StaticUser | null>(null);

    // Form states
    newUser = {
        username: '',
        email: '',
        role: 'Customer',
        firstName: '',
        lastName: '',
        phone: ''
    };

    newPassword = '';

    personalInfoForm = {
        firstName: '',
        lastName: '',
        phone: ''
    };

    emailForm = {
        newEmail: '',
        verificationCode: '',
        codeSent: false
    };

    roleForm = {
        newRole: ''
    };

    roles = ['Admin', 'Customer', 'Technical', 'Head_Technical', 'Chair', 'TRC Memeber'];
    roleOptions = [
        { text: 'Admin', value: 'Admin' },
        { text: 'Customer', value: 'Customer' },
        { text: 'Technical', value: 'Technical' },
        { text: 'Head_Technical', value: 'Head_Technical' },
        { text: 'Chair', value: 'Chair' },
        { text: 'TRC Memeber', value: 'TRC Memeber' }
    ];

    // Table Configuration
    columns = [
        { key: 'no', label: 'ល.រ' },
        { key: 'username', label: 'Username' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'personalInfo', label: 'Personal Info' },
        { key: 'registeredAt', label: 'Registered Date' },
        { key: 'twoFactorEnabled', label: '2FA Setup' },
        { key: 'statusText', label: 'Status' }
    ];

    customRenderers = {
        no: (params: any) => {
            return params.node.rowIndex + 1;
        },
        username: (params: any) => {
            const avatarUrl = params.data.avatar || `https://ui-avatars.com/api/?name=${params.value}&background=random`;
            return `
                <div class="d-flex align-items-center gap-2 h-100">
                    <img src="${avatarUrl}" alt="Avatar" class="rounded-circle" width="32" height="32" style="object-fit:cover;">
                    <span class="fw-medium">${params.value}</span>
                </div>
            `;
        },
        registeredAt: (params: any) => {
            if (!params.value) return 'N/A';
            const d = new Date(params.value);
            return '<span class="text-muted small">' + d.toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) + '</span>';
        },
        personalInfo: (params: any) => {
            const info = params.value;
            return `<div>${info.firstName} ${info.lastName}</div><small class="text-muted" style="line-height:1.2;display:block;">${info.phone}</small>`;
        },
        twoFactorEnabled: (params: any) => {
            return params.value
                ? `<div class="d-flex align-items-center text-success"><i class="bi bi-shield-check me-2"></i> On</div>`
                : `<div class="d-flex align-items-center text-muted"><i class="bi bi-shield-x me-2"></i> Off</div>`;
        },
        statusText: StatusCellRendererComponent
    };

    extraActions = (user: StaticUser) => {
        const actions = [
            {
                label: 'Change Password',
                icon: 'bi-key',
                onClick: () => this.openPasswordModal(user)
            },
            {
                label: 'Change Personal Info',
                icon: 'bi-person',
                onClick: () => this.openPersonalInfoModal(user)
            },
            {
                label: 'Change Email',
                icon: 'bi-envelope',
                onClick: () => this.openEmailModal(user)
            },
            {
                label: 'Change Role',
                icon: 'bi-shield-lock',
                onClick: () => this.openRoleModal(user)
            },
            {
                label: user.active ? 'Deactivate User' : 'Activate User',
                icon: user.active ? 'bi-person-x' : 'bi-person-check',
                danger: user.active,
                onClick: () => this.toggleActive(user)
            }
        ];

        if (user.twoFactorEnabled) {
            actions.push({
                label: 'Remove 2FA',
                icon: 'bi-phone-vibrate',
                danger: true,
                onClick: () => this.remove2FA(user)
            });
        } else {
            actions.push({
                label: 'Enable 2FA',
                icon: 'bi-shield-check',
                onClick: () => this.enable2FA(user)
            });
        }

        return actions;
    };

    // Filter Configuration
    searchQuery = '';
    filterValues: any = {};
    filterConfig = [
        {
            key: 'role',
            type: 'select' as const,
            placeholder: 'All Roles',
            options: [
                { text: 'All Roles', value: '' },
                ...this.roles.map(r => ({ text: r, value: r }))
            ]
        },
        {
            key: 'status',
            type: 'select' as const,
            placeholder: 'All Status',
            options: [
                { text: 'All Status', value: '' },
                { text: 'Active', value: 'true' },
                { text: 'Inactive', value: 'false' }
            ]
        }
    ];

    filteredUsers = computed(() => {
        let result = this.users();

        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            result = result.filter(u =>
                u.username.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                (u.personalInfo?.firstName || '').toLowerCase().includes(q) ||
                (u.personalInfo?.lastName || '').toLowerCase().includes(q)
            );
        }

        if (this.filterValues['role']) {
            result = result.filter(u => u.role === this.filterValues['role']);
        }

        if (this.filterValues['status']) {
            const isActive = this.filterValues['status'] === 'true';
            result = result.filter(u => u.active === isActive);
        }

        // Map status for StatusCellRenderer without overwriting the active boolean
        return result.map(u => ({
            ...u,
            statusText: u.active ? 'Active' : 'Inactive'
        }));
    });

    ngOnInit() { }

    formattedDate() {
        const d = new Date();
        return d.toLocaleDateString('km-KH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }

    openCreateModal() {
        this.newUser = { username: '', email: '', role: 'Customer', firstName: '', lastName: '', phone: '' };
        this.showCreateModal.set(true);
    }

    createUser() {
        this.userService.addUser({
            username: this.newUser.username,
            email: this.newUser.email,
            role: this.newUser.role,
            avatar: '',
            registeredAt: new Date().toISOString(),
            active: true,
            twoFactorEnabled: false,
            personalInfo: {
                firstName: this.newUser.firstName,
                lastName: this.newUser.lastName,
                phone: this.newUser.phone
            }
        });
        this.showCreateModal.set(false);
    }

    openPasswordModal(user: StaticUser) {
        this.selectedUser.set(user);
        this.newPassword = '';
        this.showPasswordModal.set(true);
    }

    changePassword() {
        if (this.selectedUser()) {
            this.userService.changePassword(this.selectedUser()!.id, this.newPassword);
            this.showPasswordModal.set(false);
        }
    }

    remove2FA(user: StaticUser) {
        this.userService.remove2FA(user.id);
    }

    enable2FA(user: StaticUser) {
        this.userService.updateUser(user.id, { twoFactorEnabled: true });
    }

    openPersonalInfoModal(user: StaticUser) {
        this.selectedUser.set(user);
        this.personalInfoForm = { ...user.personalInfo };
        this.showPersonalInfoModal.set(true);
    }

    updatePersonalInfo() {
        if (this.selectedUser()) {
            this.userService.updateUser(this.selectedUser()!.id, { personalInfo: this.personalInfoForm });
            this.showPersonalInfoModal.set(false);
        }
    }

    openEmailModal(user: StaticUser) {
        this.selectedUser.set(user);
        this.emailForm = { newEmail: '', verificationCode: '', codeSent: false };
        this.showEmailModal.set(true);
    }

    sendVerificationCode() {
        // Simulate sending code
        if (this.emailForm.newEmail) {
            this.emailForm.codeSent = true;
            alert('Verification code sent to ' + this.emailForm.newEmail + '. (Use any code to verify)');
        }
    }

    verifyAndChangeEmail() {
        if (this.selectedUser() && this.emailForm.codeSent && this.emailForm.verificationCode) {
            this.userService.changeEmail(this.selectedUser()!.id, this.emailForm.newEmail);
            this.showEmailModal.set(false);
        }
    }

    openRoleModal(user: StaticUser) {
        this.selectedUser.set(user);
        this.roleForm.newRole = user.role;
        this.showRoleModal.set(true);
    }

    changeRole() {
        if (this.selectedUser()) {
            this.userService.updateUser(this.selectedUser()!.id, { role: this.roleForm.newRole });
            this.showRoleModal.set(false);
        }
    }

    toggleActive(user: StaticUser) {
        this.userService.updateUser(user.id, { active: !user.active });
    }
}
