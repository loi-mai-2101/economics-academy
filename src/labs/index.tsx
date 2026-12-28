import type { ComponentType } from 'react';
import type { LabId } from '../types';
import * as M from './market';
import * as F from './firm';

export const LABS: Record<LabId, ComponentType> = {
  ppf: F.PpfLab, trade: F.TradeLab, market: M.MarketLab, elasticity: M.ElasticityLab, surplus: M.SurplusLab,
  control: M.ControlLab, tax: M.TaxLab, tariff: M.TariffLab, externality: M.ExternalityLab, budget: F.BudgetLab,
  cost: F.CostLab, firm: F.FirmLab, monopoly: F.MonopolyLab, game: F.GameLab, labour: F.LabourLab, lorenz: F.LorenzLab, lemons: F.LemonsLab,
};
