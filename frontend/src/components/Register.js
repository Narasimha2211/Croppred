import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const indianStates = [
  "Andhra Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Telangana",
  "Maharashtra", "Gujarat", "Madhya Pradesh", "Rajasthan", "Punjab",
  "Haryana", "Uttar Pradesh", "Bihar", "West Bengal", "Odisha"
];

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    state: '',
    district: '',
    phone_number: '',
    notification_preferences: {
      weather_notifications_enabled: true,
      crop_notifications_enabled: true,
      weather_notification_frequency: 'daily',
      crop_notification_frequency: 'weekly'
    }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError(t('Passwords do not match'));
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:8001/register', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        full_name: formData.full_name,
        state: formData.state,
        district: formData.district
      });

      if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify({
          username: formData.username,
          state: formData.state
        }));
        navigate('/crop-predictor');
      }
    } catch (error) {
      setError(error.response?.data?.detail || t('Registration failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {t('Register your farm account')}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Username field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                {t('Username')}
              </label>
              <div className="mt-1">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            {/* Email field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                {t('Email')}
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            {/* Full Name field */}
            <div>
              <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">
                {t('Full Name')}
              </label>
              <div className="mt-1">
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            {/* State field */}
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                {t('State')}
              </label>
              <div className="mt-1">
                <select
                  id="state"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">{t('Select a state')}</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* District field */}
            <div>
              <label htmlFor="district" className="block text-sm font-medium text-gray-700">
                {t('District')}
              </label>
              <div className="mt-1">
                <input
                  id="district"
                  name="district"
                  type="text"
                  required
                  value={formData.district}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            {/* Phone Number field */}
            <div>
              <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700">
                {t('Phone Number')}
              </label>
              <div className="mt-1">
                <input
                  id="phone_number"
                  name="phone_number"
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                {t('You will receive weather and crop recommendations via SMS')}
              </p>
            </div>

            {/* Notification Preferences */}
            <div className="space-y-4 mt-4">
              <h3 className="text-lg font-medium text-gray-900">{t('Notification Preferences')}</h3>
              
              {/* Weather Notifications */}
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="weather_notifications" className="block text-sm font-medium text-gray-700">
                    {t('Weather Notifications')}
                  </label>
                  <p className="text-sm text-gray-500">{t('Receive updates about weather conditions')}</p>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="weather_notifications"
                    name="notification_preferences.weather_notifications_enabled"
                    checked={formData.notification_preferences.weather_notifications_enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      notification_preferences: {
                        ...formData.notification_preferences,
                        weather_notifications_enabled: e.target.checked
                      }
                    })}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* Weather Notification Frequency */}
              {formData.notification_preferences.weather_notifications_enabled && (
                <div>
                  <label htmlFor="weather_frequency" className="block text-sm font-medium text-gray-700">
                    {t('Weather Updates Frequency')}
                  </label>
                  <select
                    id="weather_frequency"
                    name="notification_preferences.weather_notification_frequency"
                    value={formData.notification_preferences.weather_notification_frequency}
                    onChange={(e) => setFormData({
                      ...formData,
                      notification_preferences: {
                        ...formData.notification_preferences,
                        weather_notification_frequency: e.target.value
                      }
                    })}
                    className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="daily">{t('Daily')}</option>
                    <option value="weekly">{t('Weekly')}</option>
                    <option value="monthly">{t('Monthly')}</option>
                  </select>
                </div>
              )}

              {/* Crop Notifications */}
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="crop_notifications" className="block text-sm font-medium text-gray-700">
                    {t('Crop Recommendations')}
                  </label>
                  <p className="text-sm text-gray-500">{t('Receive updates about crop recommendations')}</p>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="crop_notifications"
                    name="notification_preferences.crop_notifications_enabled"
                    checked={formData.notification_preferences.crop_notifications_enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      notification_preferences: {
                        ...formData.notification_preferences,
                        crop_notifications_enabled: e.target.checked
                      }
                    })}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* Crop Notification Frequency */}
              {formData.notification_preferences.crop_notifications_enabled && (
                <div>
                  <label htmlFor="crop_frequency" className="block text-sm font-medium text-gray-700">
                    {t('Crop Updates Frequency')}
                  </label>
                  <select
                    id="crop_frequency"
                    name="notification_preferences.crop_notification_frequency"
                    value={formData.notification_preferences.crop_notification_frequency}
                    onChange={(e) => setFormData({
                      ...formData,
                      notification_preferences: {
                        ...formData.notification_preferences,
                        crop_notification_frequency: e.target.value
                      }
                    })}
                    className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="daily">{t('Daily')}</option>
                    <option value="weekly">{t('Weekly')}</option>
                    <option value="monthly">{t('Monthly')}</option>
                  </select>
                </div>
              )}
            </div>

            {/* Password fields */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                {t('Password')}
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                {t('Confirm Password')}
              </label>
              <div className="mt-1">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm">
                {error}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400"
              >
                {loading ? t('Registering...') : t('Register')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
