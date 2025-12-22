import { CompanyDataType } from "@/types/company-types";
import { ContactDataType } from "@/types/contact-types";

export function mapToApiToPayload(
  company: CompanyDataType,
  contact: ContactDataType
) {
  return {
    name: company.businessName,
    type: company.type,
    address: {
      line1: company.address1,
      line2: company.address2,
      city: company.city,
      state: company.state,
      zip: company.zip,
    },
    contact: {
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
    },
  };
}
