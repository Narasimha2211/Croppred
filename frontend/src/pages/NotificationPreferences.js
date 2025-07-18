import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

export default function NotificationPreferences() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    weather_notifications_enabled: true,
    crop_notifications_enabled: true,
    weather_notification_frequency: 'daily',
    crop_notification_frequency: 'weekly'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await axios.get(`${process.env.REACT_APP_API_URL}/user/preferences`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setPreferences(JSON.parse(response.data.notification_preferences));
      setLoading(false);
    } catch (err) {
      setError(t('Failed to load preferences'));
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      await axios.post(
        `${process.env.REACT_APP_API_URL}/user/preferences`,
        { notification_preferences: preferences },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess(t('Preferences updated successfully'));
    } catch (err) {
      setError(t('Failed to update preferences'));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p>{t('Loading...')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">
            {t('Notification Preferences')}
          </h1>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
              <p className="text-green-700">{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Weather Notifications */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-base font-medium text-gray-900">
                    {t('Weather Notifications')}
                  </label>
                  <p className="text-sm text-gray-500">
                    {t('Receive updates about weather conditions')}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.weather_notifications_enabled}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    weather_notifications_enabled: e.target.checked
                  })}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>

              {preferences.weather_notifications_enabled && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {t('Frequency')}
                  </label>
                  <select
                    value={preferences.weather_notification_frequency}
                    onChange={(e) => setPreferences({
                      ...preferences,
                      weather_notification_frequency: e.target.value
                    })}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                  >
                    <option value="daily">{t('Daily')}</option>
                    <option value="weekly">{t('Weekly')}</option>
                    <option value="monthly">{t('Monthly')}</option>
                  </select>
                </div>
              )}
            </div>

            {/* Crop Notifications */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-base font-medium text-gray-900">
                    {t('Crop Recommendations')}
                  </label>
                  <p className="text-sm text-gray-500">
                    {t('Receive updates about crop recommendations')}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.crop_notifications_enabled}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    crop_notifications_enabled: e.target.checked
                  })}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>

              {preferences.crop_notifications_enabled && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {t('Frequency')}
                  </label>
                  <select
                    value={preferences.crop_notification_frequency}
                    onChange={(e) => setPreferences({
                      ...preferences,
                      crop_notification_frequency: e.target.value
                    })}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                  >
                    <option value="daily">{t('Daily')}</option>
                    <option value="weekly">{t('Weekly')}</option>
                    <option value="monthly">{t('Monthly')}</option>
                  </select>
                </div>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                {t('Save Preferences')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
