"use client";

import { useState } from "react";
import phones from "@/data/phones";
import {
  Wrapper,
  Flag,
  PrefixContainer,
  PrefixText,
  Caret,
  Dropdown,
  Option,
  PhoneInput,
} from "./PhoneSelect.styles";
import Image from "next/image";
import { useContactStore } from "@/store/contact-store";
import { FieldError } from "../FieldError";

type ItemType = {
  name: string;
  phone_code: string;
  flag_url: string;
};

export default function PhoneSelect() {
  const phone = useContactStore((state) => state.phone);
  const setField = useContactStore((state) => state.setField);
  const errors = useContactStore((state) => state.errors);

  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState(phones[0]);

  const handleSelect = (item: ItemType) => {
    setCountry(item);
    setOpen(false);
  };

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 10);

    const len = digits.length;

    if (len === 0) return "";

    if (len < 4) {
      return `(${digits}`;
    }

    if (len < 7) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    }

    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setField("phone", formatted);
  };

  return (
    <>
      <Wrapper $error={!!errors?.phone}>
        {/* FLAG */}
        <Flag src={country.flag_url} alt={country.name} />

        {/* PREFIX + CARET */}
        <PrefixContainer onClick={() => setOpen((o) => !o)}>
          <PrefixText>{country.phone_code}</PrefixText>
          <Caret>▼</Caret>
        </PrefixContainer>

        {/* PHONE INPUT */}
        <PhoneInput
          type="tel"
          placeholder="(555) 000-0000"
          value={phone}
          name="phone"
          id="phone"
          onChange={handleChange}
        />

        {/* DROPDOWN */}
        {open && (
          <Dropdown>
            {phones.map((item) => (
              <Option key={item.name} onClick={() => handleSelect(item)}>
                <Image
                  src={item.flag_url}
                  alt={item.name}
                  width={24}
                  height={16}
                />
                <span>
                  {item.name} {item.phone_code}
                </span>
              </Option>
            ))}
          </Dropdown>
        )}
      </Wrapper>
      {errors?.phone && <FieldError errors={errors} field="phone" />}
    </>
  );
}
