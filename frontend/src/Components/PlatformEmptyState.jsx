import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';

export default function PlatformEmptyState({
  platform,
  icon,
  materialIcon,
  accentColor = '#c0c1ff',
  description,
  error,
  compact = false,
  className = '',
}) {
  const isError = Boolean(error);
  const borderColor = isError ? '#ffb4ab4d' : `${accentColor}40`;
  const bgColor = isError ? '#ffb4ab0d' : `${accentColor}0d`;
  const actionColor = isError ? '#ffb4ab' : accentColor;

  if (compact) {
    return (
      <div
        className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 border ${className}`}
        style={{ borderColor, backgroundColor: bgColor }}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isError ? (
            <AlertCircle size={14} className="text-[#ffb4ab] shrink-0" />
          ) : icon ? (
            icon
          ) : (
            <span
              className="material-symbols-outlined text-[15px] shrink-0"
              style={{ color: accentColor }}
            >
              {materialIcon || 'link'}
            </span>
          )}
          <span className="text-[11px] sm:text-[12px] text-[#c7c4d7] truncate">
            {isError ? error : description || `${platform} not connected`}
          </span>
        </div>
        <Link
          to="/profile"
          className="inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap shrink-0 hover:underline"
          style={{ color: actionColor }}
        >
          {isError ? 'Fix' : 'Connect'}
          <ArrowRight size={12} />
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 border ${className}`}
      style={{ borderColor, backgroundColor: bgColor }}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        <div
          className="w-9 h-9 rounded-lg bg-[#222a3d] border flex items-center justify-center shrink-0"
          style={{ borderColor }}
        >
          {isError ? (
            <AlertCircle size={18} className="text-[#ffb4ab]" />
          ) : icon ? (
            icon
          ) : (
            <span
              className="material-symbols-outlined text-[19px]"
              style={{ color: accentColor }}
            >
              {materialIcon || 'link'}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-[13px] sm:text-[14px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans']">
            {isError
              ? `Unable to load ${platform} data`
              : `${platform} not connected`}
          </p>
          <p className="text-[12px] text-[#c7c4d7] mt-0.5 break-words">
            {isError
              ? error
              : description ||
                `Add your ${platform} handle in Profile Settings to populate these stats.`}
          </p>
        </div>
      </div>

      <Link
        to="/profile"
        className="inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold px-3.5 py-2 text-[12px] sm:text-[13px] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 w-full sm:w-auto"
        style={{
          backgroundColor: isError ? '#ffb4ab1f' : `${accentColor}1f`,
          color: actionColor,
          border: `1px solid ${borderColor}`,
        }}
      >
        {isError ? 'Update Handle' : `Connect ${platform}`}
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
