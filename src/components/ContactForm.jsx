import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClass = 'w-full border border-[#DDDDDD] bg-light rounded px-4 py-3 text-sm outline-none focus:border-primary';

export default function ContactForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({ mode: 'onBlur' });

    const onSubmit = async (formData) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast.success(`Teşekkürler ${formData.name}! Mesajını aldık, en kısa sürede sana döneceğiz.`);
        reset();
    };

    return (
        <section id="contact-form" className='flex justify-center bg-light px-6 py-20 scroll-mt-20'>
            <form 
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className='flex flex-col gap-5 w-full max-w-xl bg-white rounded-lg shadow-md px-8 py-10'

            >
                <div className='flex flex-col items-center gap-2 text-center'>
                    <h6 className='text-sm font-bold text-primary'>SEND US A MESSAGE</h6>
                    <h2 className='text-3xl font-bold text-dark'>Contact Form</h2>

                </div>

                <div className='flex flex-col md:flex-row gap-5'>
                    <label className='flex flex-col gap-2 md:w-1/2 text-sm font-bold text-dark'>
                    Name
                    <input 
                        className={inputClass}
                        placeholder='Your name'
                        {...register('name', {
                            required: 'Name is required',
                            minLength: { value:3, message: "Name must be at least 3 characters"},

                        })}
                    />
                    {errors.name && <span className='text-xs font-normal text-danger'>{errors.name.message}</span>}
                    </label>

                    <label className='flex flex-col gap-2 md:w-1/2 text-sm font-bold text-dark'>
                    Email
                    <input 
                        type="email"
                        className={inputClass}
                        placeholder="you@example.com"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: { value: EMAIL_PATTERN, message: 'Please enter a valid email.' },
                        })}
                    />
                    {errors.email && <span className='text-xs font-normal text-danger'>{errors.email.message}</span>}

                    </label>

                </div>
                <label className='flex flex-col gap-2 text-sm font-bold text-dark'>
                    Subject
                    <input 
                        className={inputClass} placeholder="How can we help?" {...register('subject')}
                    />
                </label>

                <label className='flex flex-col gap-2 text-sm font-bold text-dark'>
                    Message
                    <textarea 
                        rows={5}
                        className={`${inputClass} resize-none`}
                        placeholder='Write your message...'
                        {...register('message', {
                            required: 'Message is required',
                            minLength: { value: 10, message: 'Message must be at least 10 characters'},

                        })}
                    />
                    {errors.message && <span className='text-xs font-normal text-danger'>{errors.message.message}</span>}
                </label>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className='flex items-center justify-center gap-2 bg-primary hover:bg-success transition-colors duration-300 text-white text-sm font-bold py-4 rounded disabled:opacity-60 disabled:cursor-not-allowed'
                >
                    {isSubmitting && <LoaderCircle size={18} className='animate-spin'/>}
                    {isSubmitting ? 'Sending...' : 'Send Message'}

                </button>

            </form>

        </section>
    );
}