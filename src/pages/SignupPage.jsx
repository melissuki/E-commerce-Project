import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useWatch } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';
import api from '../api/api';
import { fetchRolesIfNeeded } from "../store/actions/clientActions";

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(\+90|0)?5\d{9}$/;
const TAX_NO_PATTERN = /^T\d{4}V\d{6}$/;
const IBAN_PATTERN = /^TR\d{24}$/;

const inputClass = 'w-full border border-[#DDDDDD] bg-light rounded px-4 py-3 text-sm outline-none focus:border-primary';

function FormField({ label, error, children }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-bold text-dark">
      {label}
      {children}
      {error && <span className="text-xs font-normal text-danger">{error.message}</span>}
    </label>
  );
}

export default function SignupPage() {
  const history = useHistory();
  const dispatch = useDispatch();
  const roles = useSelector((state) => state.client.roles);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });

   useEffect(() => {
    dispatch(fetchRolesIfNeeded()).catch(() => toast.error('Roller yüklenemedi, sayfayı yenileyin.'));
   }, [dispatch]);

  useEffect(() => {
    const customerRole = roles.find((role) => role.code === 'customer');
    if (customerRole) setValue('role_id', String(customerRole.id));
  }, [roles, setValue]);

  const storeRole = roles.find((role) => role.code === 'store');
  const selectedRoleId = useWatch({ control, name: 'role_id' });
  const isStore = storeRole && selectedRoleId === String(storeRole.id);

  const onSubmit = async (formData) => {
    setServerError('');

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role_id: Number(formData.role_id),
    };

    if (isStore) {
      payload.store = {
        name: formData.store.name,
        phone: formData.store.phone,
        tax_no: formData.store.tax_no,
        bank_account: formData.store.bank_account,
      };
    }

    try {
      await api.post('/signup', payload);
      toast.warning('You need to click link in email to activate your account!');
      if (history.length > 2) {
        history.goBack();
      } else {
        history.push('/');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Bir şeyler ters gitti, tekrar deneyin.';
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <section className="flex justify-center bg-light px-6 py-16">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 w-full max-w-md bg-white rounded-lg shadow-md px-8 py-10"
      >
        <h2 className="text-2xl font-bold text-dark text-center">Sign Up</h2>

        <FormField label="Name" error={errors.name}>
          <input
            className={inputClass}
            placeholder="Your name"
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
            })}
          />
        </FormField>

        <FormField label="Email" error={errors.email}>
          <input
            type="email"
            className={inputClass}
            placeholder="you@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: EMAIL_PATTERN, message: 'Please enter a valid email' },
            })}
          />
        </FormField>

        <FormField label="Password" error={errors.password}>
          <input
            type="password"
            className={inputClass}
            {...register('password', {
              required: 'Password is required',
              pattern: {
                value: PASSWORD_PATTERN,
                message: 'Min 8 characters with upper case, lower case, number and special character',
              },
            })}
          />
        </FormField>

        <FormField label="Confirm Password" error={errors.confirmPassword}>
          <input
            type="password"
            className={inputClass}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === getValues('password') || 'Passwords do not match',
            })}
          />
        </FormField>

        <FormField label="Role" error={errors.role_id}>
          <select className={inputClass} {...register('role_id', { required: 'Please select a role' })}>
            {roles.map((role) => (
              <option key={role.id} value={String(role.id)}>
                {role.name}
              </option>
            ))}
          </select>
        </FormField>

        {isStore && (
          <div className="flex flex-col gap-5 border-t border-[#ECECEC] pt-5">
            <h5 className="text-base font-bold text-primary">Store Information</h5>

            <FormField label="Store Name" error={errors.store?.name}>
              <input
                className={inputClass}
                {...register('store.name', {
                  required: 'Store name is required',
                  minLength: { value: 3, message: 'Store name must be at least 3 characters' },
                })}
              />
            </FormField>

            <FormField label="Store Phone" error={errors.store?.phone}>
              <input
                className={inputClass}
                placeholder="05XXXXXXXXX"
                {...register('store.phone', {
                  required: 'Store phone is required',
                  pattern: { value: PHONE_PATTERN, message: 'Please enter a valid Türkiye phone number' },
                })}
              />
            </FormField>

            <FormField label="Store Tax ID" error={errors.store?.tax_no}>
              <input
                className={inputClass}
                placeholder="T1234V123456"
                {...register('store.tax_no', {
                  required: 'Tax ID is required',
                  pattern: { value: TAX_NO_PATTERN, message: 'Tax ID must match TXXXXVXXXXXX' },
                })}
              />
            </FormField>

            <FormField label="Store Bank Account (IBAN)" error={errors.store?.bank_account}>
              <input
                className={inputClass}
                placeholder="TR000000000000000000000000"
                {...register('store.bank_account', {
                  required: 'IBAN is required',
                  pattern: { value: IBAN_PATTERN, message: 'Please enter a valid IBAN (TR + 24 digits)' },
                })}
              />
            </FormField>
          </div>
        )}

        {serverError && <p className="text-sm text-danger text-center">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 bg-primary text-white text-sm font-bold py-4 rounded disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <LoaderCircle size={18} className="animate-spin" />}
          {isSubmitting ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
    </section>
  );
}