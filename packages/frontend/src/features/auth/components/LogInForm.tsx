// import * as React from 'react';
// import GoogleLoginButton from './GoogleLoginButton';
// import '../../../App.css'
// import { LogInValues } from '../authTypes';
// import {z} from 'zod'
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { Button } from '@mui/material';
// import {useState,useEffect} from 'react'


// import Box from '@mui/material/Box';
// import Input from '@mui/material/Input';
// import InputLabel from '@mui/material/InputLabel';
// import InputAdornment from '@mui/material/InputAdornment';
// import FormControl from '@mui/material/FormControl';
// import TextField from '@mui/material/TextField';
// import AccountCircle from '@mui/icons-material/AccountCircle';
// import IconButton from '@mui/material/IconButton';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';
// import OutlinedInput from '@mui/material/OutlinedInput';




// const signUpSchema = z.object({
//   userName: z.string().min(2, 'שם משתמש חובה'),
//   password: z.string().min(6, 'הסיסמה חייבת להיות לפחות 6 תווים'),
// });

// type LogInFormProps = {
//   onSubmit: (data: { userName: string; password: string }) => void;
//   onGoogleLogIn: () => void;   
//   onGithubLogIn: () => void;
// };


// const LogInForm: React.FC<LogInFormProps>=({onSubmit ,onGoogleLogIn ,onGithubLogIn}) => {

//     const { register, handleSubmit, formState: { errors } } = useForm<LogInValues>({
//         resolver: zodResolver(signUpSchema),
//       });

//     const [showPassword, setShowPassword] = React.useState(true);
//     const [userName,setUserName]=useState("")
//     const [password,setPassword]=useState("")

//     const handleClickShowPassword = () => setShowPassword((show) => !show);

//     const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
//         event.preventDefault();
//     };

//     const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
//         event.preventDefault();
//     };



   



//     return <>
//         <p>login page</p>
//         <form className='loginForm'>
//             <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
//             <InputLabel htmlFor="outlined-adornment-password">User Name</InputLabel>
//             <OutlinedInput
//                 onChange={(e)=>{setUserName(e.target.value)}}
//                 id="outlined-adornment-username"
//                 type={ 'text'}
//                 endAdornment={
//                 <InputAdornment position="end">
//                     <AccountCircle />
//                 </InputAdornment>
//                 }
//                 label="User Name"
//             />
//             </FormControl>
//                       <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
//             <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
//             <OutlinedInput
//                 onChange={(e)=>{setPassword(e.target.value)}}
//                 id="outlined-adornment-password"
//                 type={showPassword ? 'password' : 'text'}
//                 endAdornment={
//                 <InputAdornment position="end">
//                     <IconButton
//                     aria-label={
//                         showPassword ? 'hide the password' : 'display the password'
//                     }
//                     onClick={handleClickShowPassword}
//                     onMouseDown={handleMouseDownPassword}
//                     onMouseUp={handleMouseUpPassword}
//                     edge="end"
//                     >
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                 </InputAdornment>
//                 }
//                 label="Password"
//             />
//             </FormControl>
//             <Button className='button' variant="outlined">Submit</Button>
//             <GoogleLoginButton />
//         </form>
       
//     </>
// }

// export default LogInForm
import * as React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, FormControl, InputLabel, InputAdornment, IconButton, OutlinedInput, FormHelperText } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import GoogleLoginButton from './GoogleLoginButton';
import '../../../App.css';
import { LogInValues } from '../authTypes';

const loginSchema = z.object({
  userName: z.string().min(2, 'שם משתמש חובה'),
  password: z.string().min(6, 'הסיסמה חייבת להיות לפחות 6 תווים'),
});

type LogInFormProps = {
  onSubmit: (data: LogInValues) => void;
  onGoogleLogIn: () => void;
  onGithubLogIn: () => void;
};

const LogInForm: React.FC<LogInFormProps> = ({ onSubmit, onGoogleLogIn, onGithubLogIn }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInValues>({
    resolver: zodResolver(loginSchema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault();

  return (
    <>
      <p>login page</p>
      <form className="loginForm" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* USERNAME FIELD */}
        <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined" error={!!errors.userName}>
          <InputLabel htmlFor="username">User Name</InputLabel>
          <OutlinedInput
            id="username"
            type="text"
            {...register('userName')}
            endAdornment={
              <InputAdornment position="end">
                <AccountCircle />
              </InputAdornment>
            }
            label="User Name"
          />
          {errors.userName && <FormHelperText>{errors.userName.message}</FormHelperText>}
        </FormControl>

        {/* PASSWORD FIELD */}
        <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined" error={!!errors.password}>
          <InputLabel htmlFor="password">Password</InputLabel>
          <OutlinedInput
            id="password"
            type={showPassword ? 'text' : 'password'}
            {...register('password')}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
          {errors.password && <FormHelperText>{errors.password.message}</FormHelperText>}
        </FormControl>

        {/* SUBMIT BUTTON */}
        <Button type="submit" className="button" variant="outlined">
          Submit
        </Button>

        {/* SOCIAL LOGIN */}
        <GoogleLoginButton onGoogleLogIn={onGoogleLogIn} onGithubLogIn={onGithubLogIn} />
      </form>
    </>
  );
};

export default LogInForm;

