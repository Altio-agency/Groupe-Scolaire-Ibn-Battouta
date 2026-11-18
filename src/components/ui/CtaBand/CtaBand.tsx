import type { ReactNode } from "react";
import { Container } from "../Section/Section";
import s from "./CtaBand.module.scss";

// Closing call to action on every page: one promise, WhatsApp as the human fallback.
export function CtaBand({ title, text, actions }: { title: ReactNode; text: string; actions: ReactNode }) {
  return (
    <section className={s.wrap}>
      <Container>
        <div className={s.box}>
          <div className={s.copy}>
            <h2 className={s.title}>{title}</h2>
            <p className={s.text}>{text}</p>
          </div>
          <div className={s.actions}>{actions}</div>
        </div>
      </Container>
    </section>
  );
}
