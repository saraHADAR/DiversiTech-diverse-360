
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SignUpFormValues } from '../authTypes';
import GoogleLoginButton from './GoogleLoginButton';  // ייבוא הרכיב

const signUpSchema = z.object({
  firstName: z.string().min(2, 'שם פרטי חובה'),
  lastName: z.string().min(2, 'שם משפחה חובה'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  password: z.string().min(6, 'הסיסמה חייבת להיות לפחות 6 תווים'),
  phone: z.string().optional(),
  role: z.enum(['student', 'manager']),
  group: z.string().optional(),
});

interface SignUpProps {
  onSubmit: (data: SignUpFormValues) => void;
  onGoogleSignIn: () => void;
  onGithubSignIn: () => void;
}

export default function SignUp({ onSubmit, onGoogleSignIn, onGithubSignIn }: SignUpProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>הצטרפות</h2>

      {/* כפתורי התחברות חברתית */}
      <GoogleLoginButton onGoogleLogIn={onGoogleSignIn} onGithubLogIn={onGithubSignIn} />

      <hr />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label>שם פרטי</label>
          <input {...register('firstName')} />
          {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName.message}</p>}
        </div>

        <div>
          <label>שם משפחה</label>
          <input {...register('lastName')} />
          {errors.lastName && <p style={{ color: 'red' }}>{errors.lastName.message}</p>}
        </div>

        <div>
          <label>אימייל</label>
          <input type="email" {...register('email')} />
          {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
        </div>

        <div>
          <label>סיסמה</label>
          <input type="password" {...register('password')} />
          {errors.password && <p style={{ color: 'red' }}>{errors.password.message}</p>}
        </div>

        <div>
          <label>טלפון (אופציונלי)</label>
          <input {...register('phone')} />
        </div>

        <div>
          <label>תפקיד</label>
          <select {...register('role')}>
            <option value="student">Student</option>
            <option value="manager">Manager</option>
          </select>
          {errors.role && <p style={{ color: 'red' }}>{errors.role.message}</p>}
        </div>

        <div>
          <label>קבוצה (אופציונלי)</label>
          <input {...register('group')} />
        </div>

        <button type="submit" style={{ marginTop: 12, padding: '8px 16px' }}>הירשם</button>
      </form>
    </div>
  );
}