import { Pages } from "@/constants/enums";
import { IFormField } from "@/types/app";

interface UseFormFieldsProps {
  slug: Pages; // 🔥 هنا عرفنا props
}

const useFormFields = ({ slug }: UseFormFieldsProps) => {
  const loginFields = (): IFormField[] => [
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "Enter your Email",
      autoFocus: true,
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "Enter your Password",
    },
  ];

  const getFormFields = (): IFormField[] => {
    switch (slug) {
      case Pages.LOGIN:
        return loginFields();
      default:
        return [];
    }
  };

  return { getFormFields };
};

export default useFormFields;
