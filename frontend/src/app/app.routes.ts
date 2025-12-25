import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const routes: Routes = [
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
    { path: 'register', loadComponent: () => import('./register/register').then(m => m.Register) },

    // User routes (require login + role 'user')
    {
        path: 'profile',
        loadComponent: () => import('./profile/profile').then(m => m.ProfileComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['user'] }
    },

    // Admin routes
    {
        path: 'admin',
        loadComponent: () => import('./admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['admin'] }
    },
    {
        path: 'admin/workouts',
        loadComponent: () => import('./admin/manage-workouts/manage-workouts').then(m => m.ManageWorkoutsComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['admin'] }
    },
    {
        path: 'admin/meals',
        loadComponent: () => import('./admin/manage-meals/manage-meals').then(m => m.ManageMealsComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['admin'] }
    },
    {
        path: 'admin/analytics',
        loadComponent: () => import('./admin/analytics/analytics').then(m => m.AnalyticsComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['admin'] }
    },

    // Trainer routes (require login + role 'trainer')
    {
        path: 'trainer',
        loadComponent: () => import('./trainer/trainer-dashboard/trainer-dashboard').then(m => m.TrainerDashboardComponent),
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['trainer'] }
    },
    // Workout Guide (frontend-only educational module)
    {
        path: 'workout-guide',
        loadComponent: () => import('./workout-guide/workout-guide.component').then(m => m.WorkoutGuideComponent),
        canActivate: [AuthGuard]
    },
    {
        path: 'workout-guide/:name',
        loadComponent: () => import('./workout-guide/exercise-detail.component').then(m => m.ExerciseDetailComponent),
        canActivate: [AuthGuard]
    },

    // Note: not-authorized page removed to keep project minimal
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];
