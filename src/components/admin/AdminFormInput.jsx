import React from "react";

export function AdminFormInput(props) {
  const { label, name, error, className, type = "text", ...rest } = props;

  if (type === "checkbox") {
    return (
      <div className={className}>
        <label className="flex items-center gap-2 text-sm text-gray-800">
          <input
            type="checkbox"
            name={name}
            className="admin-input h-4 w-4 border border-gray-300 bg-white"
            {...rest}
          />
          <span>{label}</span>
        </label>
        {error && (
          <p className="mt-1 text-xs text-red-600 leading-snug">{error}</p>
        )}
      </div>
    );
  }

  if (type === "textarea") {
    return (
      <div className={className}>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          {label}
        </label>
        <textarea
          name={name}
          className="admin-input w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-500"
          rows={4}
          {...rest}
        />
        {error && (
          <p className="mt-1 text-xs text-red-600 leading-snug">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <label className="block text-xs font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        className="admin-input w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-500"
        {...rest}
      />
      {error && (
        <p className="mt-1 text-xs text-red-600 leading-snug">{error}</p>
      )}
    </div>
  );
}

