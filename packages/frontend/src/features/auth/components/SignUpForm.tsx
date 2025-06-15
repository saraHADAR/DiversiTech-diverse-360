
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SignUpFormValues } from '../authTypes';

const signUpSchema = z.object({
  firstName: z.string().min(2, 'שם פרטי חובה'),
  lastName: z.string().min(2, 'שם משפחה חובה'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  password: z.string()
  .min(8, 'הסיסמה חייבת להיות לפחות 8 תווים')
  .regex(/[A-Z]/, 'הסיסמה חייבת להכיל אות גדולה באנגלית')
  .regex(/[a-z]/, 'הסיסמה חייבת להכיל אות קטנה באנגלית')
  .regex(/[0-9]/, 'הסיסמה חייבת להכיל ספרה')
  .regex(/[^A-Za-z0-9]/, 'הסיסמה חייבת להכיל תו מיוחד'),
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

      <button onClick={onGoogleSignIn}>התחברות עם Google</button>
      <button onClick={onGithubSignIn}>התחברות עם GitHub</button>

      <hr />

      <form onSubmit={handleSubmit(onSubmit)}>
      
        <div>
          <label>שם פרטי</label>
          <input {...register('firstName')} />
          {errors.firstName && <p>{errors.firstName.message}</p>}
        </div>

        <div>
          <label>שם משפחה</label>
          <input {...register('lastName')} />
          {errors.lastName && <p>{errors.lastName.message}</p>}
        </div>

        <div>
          <label>אימייל</label>
          <input type="email" {...register('email')} />
          {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
          <label>סיסמה</label>
          <input type="password" {...register('password')} />
          {errors.password && <p>{errors.password.message}</p>}
        </div>

        <div>
          <label>טלפון</label>
          <input {...register('phone')} />
        </div>

        <div>
          <label>תפקיד</label>
          <select {...register('role')}>
            <option value="student">Student</option>
            <option value="manager">Manager</option>
          </select>
          {errors.role && <p>{errors.role.message}</p>}
        </div>

        <div>
          <label>קבוצה</label>
          <input {...register('group')} />
        </div>

        <button type="submit">הירשם</button>
      </form>
    </div>
  );
}
