// Biểu tượng dùng trong sơ đồ (flow). Cần thêm thì thêm ở đây.
import { ArrowDown, ArrowUp, Banknote, BookOpen, Brain, Briefcase, Building2, Calendar, ChartLine, CircleCheck, CircleHelp, CircleOff, Clock, CloudFog, Coins, Database, Dices, Eye, Factory, FileText, Filter, Flag, Gavel, Globe, GraduationCap, Handshake, HeartPulse, House, Landmark, Leaf, Lightbulb, MessageSquare, Package, Percent, PiggyBank, Repeat, Scale, Search, Shield, Ship, ShoppingCart, Shuffle, Signature, Sprout, Store, Target, TriangleAlert, Truck, User, Users, UsersRound, Vote, Wrench, type LucideIcon } from 'lucide-react';

export const ICONS = {
  up: ArrowUp, down: ArrowDown, box: Package, queue: UsersRound, scale: Scale, coins: Coins, store: Store, people: Users, fund: PiggyBank, heal: HeartPulse, eye: Eye, sign: Signature, dice: Dices, factory: Factory, smoke: CloudFog, home: House, calendar: Calendar, zero: CircleOff,
  cash: Banknote, book: BookOpen, brain: Brain, job: Briefcase, firm: Building2, chart: ChartLine, check: CircleCheck, ask: CircleHelp, clock: Clock, data: Database, doc: FileText, filter: Filter, flag: Flag, law: Gavel, world: Globe, study: GraduationCap, deal: Handshake, bank: Landmark, leaf: Leaf, idea: Lightbulb, talk: MessageSquare, rate: Percent, loop: Repeat, search: Search, shield: Shield, ship: Ship, cart: ShoppingCart, shuffle: Shuffle, grow: Sprout, target: Target, alert: TriangleAlert, truck: Truck, person: User, vote: Vote, tool: Wrench,
} satisfies Record<string, LucideIcon>;
export type IconName = keyof typeof ICONS;
