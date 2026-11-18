import { resolveLocale } from "@/lib/locale";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getLeadForm } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { whatsappUrl } from "@/lib/whatsapp";
import { PageCta } from "@/components/blocks/PageCta";
import { PhotoStrip, type StripPhoto } from "@/components/blocks/Blocks";
import { LeadForm } from "@/components/forms/LeadForm/LeadForm";
import { Button } from "@/components/ui/Button/Button";
import { Callout } from "@/components/ui/Callout/Callout";
import { DataTable } from "@/components/ui/DataTable/DataTable";
import { Grid } from "@/components/ui/Grid/Grid";
import { CheckList, DotList } from "@/components/ui/List/List";
import { PhotoCard } from "@/components/ui/Card/Card";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { Section } from "@/components/ui/Section/Section";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead/SectionHead";
import { Split } from "@/components/ui/Split/Split";
import { Steps, type StepItem } from "@/components/ui/Steps/Steps";
import { Link } from "@/i18n/navigation";
import type { ImageName } from "@/lib/images";
import s from "../page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "robotique", "robotics");
}

export default async function RoboticsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "robotics" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const common = await getTranslations({ locale, namespace: "common" });
  const form = await getLeadForm(locale, "trial");
  const levels = t.raw("levels.items") as { tag: string; title: string; text: string; list: string[]; alt: string }[];
  const levelImages: { image: ImageName; position?: string }[] = [{ image: "robotics-lego" }, { image: "robotics-build", position: "30% 50%" }, { image: "lab-girl", position: "50% 30%" }];
  const gallery = t.raw("gallery.photos") as { caption: string; alt: string }[];
  const strip: StripPhoto[] = [
    { image: "robotics-lego", alt: gallery[0].alt, caption: gallery[0].caption },
    { image: "robotics-build", alt: gallery[1].alt, caption: gallery[1].caption, position: "20% 50%" },
    { image: "robotics-kids", alt: gallery[2].alt, caption: gallery[2].caption, position: "50% 35%" },
  ];
  const callout = t.raw("gains.callout") as { title: string; text: string; link: string };

  return (
    <>
      <PageHero
        variant="split"
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("programs"), href: "/programmes" }, { label: t("hero.crumb") }]}
        crumbsLabel={nav("breadcrumbs")}
        eyebrow={t("hero.eyebrow")}
        title={t.rich("hero.title", rich)}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href="#essai" arrow>
              {t("hero.cta")}
            </Button>
            <Button href={whatsappUrl(form.whatsappMessage)} external variant="whatsapp" icon="whatsapp">
              WhatsApp
            </Button>
          </>
        }
        extra={
          <ul className={s.chips}>
            {(t.raw("hero.chips") as string[]).map((c, i) => (
              <li key={c} className={i === 0 ? s.liveChip : undefined}>
                {c}
              </li>
            ))}
          </ul>
        }
        image="robotics-kids"
        imageAlt={t("hero.alt")}
        imagePosition="50% 30%"
        imageTag={t("hero.tag")}
      />

      <Section tone="white">
        <SectionHead eyebrow={t("levels.eyebrow")} title={t.rich("levels.title", rich)} aside={t("levels.aside")} />
        <Grid cols={3}>
          {levels.map((l, i) => (
            <PhotoCard key={l.title} image={levelImages[i].image} position={levelImages[i].position} alt={l.alt} tags={[l.tag]} title={l.title}>
              <p>{l.text}</p>
              <DotList items={l.list} />
            </PhotoCard>
          ))}
        </Grid>
      </Section>

      <Section>
        <Split
          ratio="even"
          left={
            <>
              <Eyebrow>{t("gains.eyebrow")}</Eyebrow>
              <h2>{t.rich("gains.title", rich)}</h2>
              <CheckList items={t.raw("gains.items") as string[]} />
              <Callout icon="heart" title={callout.title}>
                <p>{callout.text}</p>{" "}
                <Link href="/inclusion" className={s.link}>
                  {callout.link}
                </Link>
              </Callout>
            </>
          }
          right={
            <>
              <DataTable caption={t("table.caption")} columns={t.raw("table.columns") as string[]} rows={t.raw("table.rows") as string[][]} hourColumns={[1]} pillColumns={[2]} />
              <p className={s.note}>{t("table.note")}</p>
            </>
          }
        />
      </Section>

      <Section tone="sand">
        <SectionHead eyebrow={t("gallery.eyebrow")} title={t.rich("gallery.title", rich)} aside={t("gallery.aside")} />
        <PhotoStrip photos={strip} />
      </Section>

      <Section id="essai">
        <Split
          ratio="right"
          left={
            <>
              <Eyebrow>{t("enroll.eyebrow")}</Eyebrow>
              <h2>{t.rich("enroll.title", rich)}</h2>
              <Steps items={t.raw("enroll.steps") as StepItem[]} />
            </>
          }
          right={<LeadForm kind="trial" {...form} />}
        />
      </Section>

      <PageCta
        locale={locale}
        title={t.rich("cta.title", rich)}
        text={t("cta.text")}
        whatsappLabel={common("writeWhatsapp")}
        whatsappMessage={form.whatsappMessage}
        secondary={{ href: "/activites#horaires", label: t("cta.action") }}
      />
    </>
  );
}
