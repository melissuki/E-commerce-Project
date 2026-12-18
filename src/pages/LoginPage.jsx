import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';
import { loginUser } from '../store/actions/clientActions';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClass = 'w-full border border-[#DDDDDD] bg-light rounded px-4 py-3 text-sm outline-none focus:border-primary';

export default function LoginPage() {
    const dispatch = useDispatch();
    const history = useHistory();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ mode: 'onBlur', defaultValues: { rememberMe: false }});

    const onSubmit = async ({ email, password, rememberMe }) => {
        try {
            const user = await dispatch(loginUser({ email, password }, rememberMe));
            toast.success(`Hoş geldin, ${user.name}!`);

            if (history.length > 2) {
                history.goBack();
            } else {
                history.push('/');
            }

        }
        catch(error) {
            toast.error(error.response?.data?.message || "Giriş yapılamadı tekrar deneyin.");

        }
    };

    return (
        <section className='flex justify-center bg-light px-6 py-16'>
            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className='flex flex-col gap-5 w-full max-w-md bg-white rounded-lg shadow-md px-8 py-10'
                >
                    <h2 className='text-2xl font-bold text-dark text-center'>Login</h2>
                    <label className='flex flex-col gap-2 text-sm font-bold text-dark'>
                        Email
                        
                        <input 
                            type="email"
                            className={inputClass}
                            placeholder='you@example.com'
                            {...register('email', {
                                required: 'Email is required',
                                pattern: { value: EMAIL_PATTERN, message: 'Lütfen geçerli bir mail adresi giriniz.'},


                            })}

                        />
                        {errors.email && <span className='text-xs font-normal text-danger'>{errors.email.message}</span>}

                    </label>

                    <label className='flex flex-col gap-2 text-sm font-bold text-dark'>
                        Password
                        <input type="password" className={inputClass} {...register('password')}/>
                    </label>

                    <label className='flex items-center gap-2 text-sm text-muted cursor-pointer'>
                        <input type="checkbox" className='w-4 h-4 accent-primary' {...register('rememberMe')}/>
                            Remember me
                    </label>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className='flex items-center justify-center gap-2 bg-primary text-white text-sm font-bold py-4 rounded disabled:opacity-60 disabled:cursor-not-allowed'

                    >
                        {isSubmitting && <LoaderCircle size={18} className='animate-spin'/>}
                        {isSubmitting ? 'Logging in...' : 'Login'}

                    </button>

                    <p className='text-sm text-muted text-center'>
                        Don't have an account? 
                        <Link to="/signup" className='font-bold text-primary hover:underline'>
                        Sign up
                        
                        </Link>

                    </p>

            </form>

        </section>
    );
}