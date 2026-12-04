import type { ComponentType } from 'react';
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiRedis, SiRedux, SiTailwindcss, SiMui,
  SiHtml5, SiCss3, SiBootstrap, SiSocketdotio, SiJsonwebtokens, SiJavascript, SiPython,
  SiC, SiGnubash, SiScikitlearn, SiTensorflow, SiNumpy, SiPandas, SiGit, SiGithub,
  SiPostman, SiDocker, SiLinux, SiFlutter, SiTypescript, SiThreedotjs,
  SiPostgresql, SiPrisma, SiSqlite, SiAntdesign, SiAxios, SiFastapi, SiTelegram,
  SiVite, SiAndroid, SiApple,
} from '@icons-pack/react-simple-icons';
import {
  Webhook, UserCheck, Network, Boxes, LockKeyhole, KeyRound, Shield, MonitorCog,
  Wifi, Router, Monitor,
} from 'lucide-react';

type IconCmp = ComponentType<{ size?: number | string; className?: string; color?: string }>;

const MAP: Record<string, IconCmp> = {
  SiReact: SiReact as IconCmp,
  SiNodedotjs: SiNodedotjs as IconCmp,
  SiExpress: SiExpress as IconCmp,
  SiMongodb: SiMongodb as IconCmp,
  SiRedis: SiRedis as IconCmp,
  SiRedux: SiRedux as IconCmp,
  SiTailwindcss: SiTailwindcss as IconCmp,
  SiMui: SiMui as IconCmp,
  SiHtml5: SiHtml5 as IconCmp,
  SiCss3: SiCss3 as IconCmp,
  SiBootstrap: SiBootstrap as IconCmp,
  SiSocketdotio: SiSocketdotio as IconCmp,
  SiJsonwebtokens: SiJsonwebtokens as IconCmp,
  SiJavascript: SiJavascript as IconCmp,
  SiPython: SiPython as IconCmp,
  SiC: SiC as IconCmp,
  SiGnubash: SiGnubash as IconCmp,
  SiScikitlearn: SiScikitlearn as IconCmp,
  SiTensorflow: SiTensorflow as IconCmp,
  SiNumpy: SiNumpy as IconCmp,
  SiPandas: SiPandas as IconCmp,
  SiGit: SiGit as IconCmp,
  SiGithub: SiGithub as IconCmp,
  SiPostman: SiPostman as IconCmp,
  SiDocker: SiDocker as IconCmp,
  SiLinux: SiLinux as IconCmp,
  SiFlutter: SiFlutter as IconCmp,
  SiTypescript: SiTypescript as IconCmp,
  SiThreedotjs: SiThreedotjs as IconCmp,
  SiPostgresql: SiPostgresql as IconCmp,
  SiPrisma: SiPrisma as IconCmp,
  SiSqlite: SiSqlite as IconCmp,
  SiAntdesign: SiAntdesign as IconCmp,
  SiAxios: SiAxios as IconCmp,
  SiFastapi: SiFastapi as IconCmp,
  SiTelegram: SiTelegram as IconCmp,
  SiVite: SiVite as IconCmp,
  SiAndroid: SiAndroid as IconCmp,
  SiApple: SiApple as IconCmp,
  Webhook, UserCheck, Network, Boxes, LockKeyhole, KeyRound, Shield, MonitorCog, Wifi, Router,
  Windows: Monitor,
};

export default function TechIcon({ name, size = 18, className = '' }: { name: string; size?: number; className?: string }) {
  const Cmp = MAP[name] ?? Boxes;
  return <Cmp size={size} className={className} />;
}
