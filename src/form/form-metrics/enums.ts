export enum FormMetricType {
  TotalsMetric = 'totals-metric',
  OverviewMetric = 'overview-metric',
  TimelineMetric = 'timeline-metric',
  DrilldownMetric = 'drilldown-metric',
  FunctionalAreaTotalsMetric = 'functional-area-totals-metric'
}

export enum FormMetricName {
  NewFormsCreated = 'NewFormsCreated',
  FormsFirstPublished = 'FormsFirstPublished',
  FormsRePublished = 'FormsRePublished',
  Submissions = 'Submissions',
  FormsInDraft = 'FormsInDraft',
  TimeToPublish = 'TimeToPublish'
}

export enum FunctionalAreaType {
  Signin = 'Signin',
  CopyAnswers = 'CopyAnswers',
  CopyPage = 'CopyPage',
  CopyForm = 'CopyForm'
}

export enum SigninMetricName {
  Registration = 'Registration',
  SuccessfulAuthentication = 'SuccessfulAuthentication',
  TooManyCodeRequests = 'TooManyCodeRequests',
  IncorrectCodeEntered = 'IncorrectCodeEntered',
  AccountDeletion = 'AccountDeletion',
  EmailAddressUpdate = 'EmailAddressUpdate',
  PhoneNumberUpdate = 'PhoneNumberUpdate',
  AccountRecoveryJourney = 'AccountRecoveryJourney',
  AccountRecoveryDetailsNotMatched = 'AccountRecoveryDetailsNotMatched'
}

export enum CopyAnswersMetricName {
  CopyAnswersSubmission = 'CopyAnswersSubmission',
  CopyAnswersForm = 'CopyAnswersForm'
}

export enum CopyPageMetricName {
  CopyPage = 'CopyPage',
  CopyPageTopForm = 'CopyPageTopForm'
}

export enum CopyFormMetricName {
  CopyForm = 'CopyForm',
  CopyFormTopForm = 'CopyFormTopForm'
}
