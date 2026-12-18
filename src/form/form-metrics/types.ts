import { type FormStatus } from '~/src/common/enums.js'
import {
  type CopyAnswersMetricName,
  type CopyFormMetricName,
  type CopyPageMetricName,
  type FormMetricName,
  type FormMetricType,
  type FunctionalAreaType,
  type SigninMetricName
} from '~/src/form/form-metrics/enums.js'

export interface FormTotalMetric {
  count?: number
  details?: {
    formId: string
    metricValue?: string | Date | number
    createdAt?: Date
  }
}

export interface FormTotalsMetric {
  type: FormMetricType.TotalsMetric
  last7Days?: Record<FormMetricName, FormTotalMetric>
  prev7Days?: Record<FormMetricName, FormTotalMetric>
  last30Days?: Record<FormMetricName, FormTotalMetric>
  prev30Days?: Record<FormMetricName, FormTotalMetric>
  lastYear?: Record<FormMetricName, FormTotalMetric>
  prevYear?: Record<FormMetricName, FormTotalMetric>
  allTime?: Record<FormMetricName, FormTotalMetric>
  liveSubmissions?: Record<string, number>
  draftSubmissions?: Record<string, number>
  daysToPublish?: Record<string, number>
  republished?: Record<string, number>
  language?: string
  updatedAt: Date
  earliestDate: Date
}

export interface FormOverviewMetric {
  type: FormMetricType.OverviewMetric
  formId: string
  formName?: string
  formStatus: FormStatus
  summaryMetrics: Record<string, number | string | string[]>
  featureMetrics: Record<string, Map<string, number>>
  submissionsCount: number
  updatedAt: Date
  language?: string
}

export interface FormTimelineMetric {
  type: FormMetricType.TimelineMetric
  formId: string
  formStatus: FormStatus
  metricName: FormMetricName
  language?: string
  metricValue: number
  createdAt: Date
}

export interface FormDrilldownMetric {
  type: FormMetricType.DrilldownMetric
  formId: string
  metricName: FormMetricName
  metricValue: number
  periodName: string
  createdAt: Date
  language?: string
}

export type FormMetric =
  | FormTotalsMetric
  | FormOverviewMetric
  | FormTimelineMetric

export type FunctionalAreaMetricName =
  | SigninMetricName
  | CopyAnswersMetricName
  | CopyPageMetricName
  | CopyFormMetricName

export interface FunctionalAreaTimelineMetric {
  type: FormMetricType.TimelineMetric
  formId?: string
  formStatus?: FormStatus
  metricName: FunctionalAreaMetricName
  metricValue: number
  metricContext?: {
    formIds: string[]
  }
  createdAt: Date
}

export interface FunctionalAreaTotalMetric {
  count: number
  countsPerForm?: Record<string, number>
  /**
   * Counts per form, split by form status (e.g. the status of the source form for 'copy form').
   * Only present for metrics where the status is known.
   */
  countsPerFormStatus?: Record<string, Partial<Record<FormStatus, number>>>
}

export interface FunctionalAreaTotalsMetric {
  type: FormMetricType.FunctionalAreaTotalsMetric
  area: FunctionalAreaType
  last7Days?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  prev7Days?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  last30Days?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  prev30Days?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  lastYear?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  prevYear?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  allTime?: Record<FunctionalAreaMetricName, FunctionalAreaTotalMetric>
  liveSubmissions?: Record<string, number>
  draftSubmissions?: Record<string, number>
  updatedAt: Date
  earliestDate: Date
}
