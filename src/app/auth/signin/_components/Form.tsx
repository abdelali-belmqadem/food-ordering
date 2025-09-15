"use client";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFieds";

function Form() {
  const { getFormFields } = useFormFields({ slug: Pages.LOGIN });

  return (
  
      <form className="space-y-4">
        {getFormFields().map((f) => (
          <div key={f.name} className="flex flex-col">
            {f.label && (
              <label htmlFor={f.name} className="mb-1 text-sm font-medium">
                {f.label}
              </label>
            )}
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              autoFocus={f.autoFocus}
              disabled={f.disabled}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-md"
        >
          Login
        </button>
      </form>

  );
}

export default Form;
