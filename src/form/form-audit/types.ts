import {
  type AuditEventMessageCategory,
  type AuditEventMessageSchemaVersion,
  type AuditEventMessageSource,
  type AuditEventMessageType,
  type FormDefinitionRequestType,
  type IdentityRecoveryNotMatchedReason
} from '~/src/form/form-audit/enums.js'
import { type Output } from '~/src/form/form-definition/types.js'
import { type FormMetadataContact } from '~/src/form/form-metadata/types.js'

export interface FormMessageDataBase {
  formId: string
  slug: string
  payload?: unknown
}

export interface ChangesMessageData<T> {
  previous: T
  new: T
}

export interface FormCreatedMessageData extends FormMessageDataBase {
  title: string
  organisation: string
  teamName: string
  teamEmail: string
}

export interface FormCopiedMessageData extends FormMessageDataBase {
  formId: string
  title: string
  sourceFormId: string
  sourceTitle: string
  sourceStatus: string
  organisation: string
  teamName: string
  teamEmail: string
}

export interface FormTitleChanges {
  title: string
}

export interface FormOrganisationChanges {
  organisation: string
}

export interface FormTeamNameChanges {
  teamName: string
}

export interface FormTeamEmailChanges {
  teamEmail: string
}

export interface FormSupportContactChanges {
  contact?: FormMetadataContact
}

export interface FormSupportPhoneChanges {
  phone?: string
}

export interface FormSupportEmailChanges {
  address?: string
  responseTime?: string
}

export interface FormSupportOnlineChanges {
  url?: string
  text?: string
}

export interface FormPrivacyNoticeChanges {
  privacyNoticeType?: string
  privacyNoticeText?: string
  privacyNoticeUrl?: string
}

export interface FormTermsAndConditionsChanges {
  termsAndConditionsAgreed?: boolean
}

export interface FormNotificationEmailChanges {
  notificationEmail?: string
}

export interface FormSubmissionGuidanceChanges {
  submissionGuidance?: string
}

export interface FormUploadedChanges {
  value: string
}

export interface FormOfflineChanges {
  offline: boolean
}

export interface FormOptionChanges {
  allowCopy: boolean
}

export interface FormTitleUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormTitleChanges>
}

export interface FormOrganisationUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormOrganisationChanges>
}

export interface FormTeamNameUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormTeamNameChanges>
}

export interface FormTeamEmailUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormTeamEmailChanges>
}

export interface FormSupportContactUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormSupportContactChanges>
}

export interface FormSupportPhoneUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormSupportPhoneChanges>
}

export interface FormSupportEmailUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormSupportEmailChanges>
}

export interface FormSupportOnlineUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormSupportOnlineChanges>
}

export interface FormPrivacyNoticeUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormPrivacyNoticeChanges>
}

export interface FormTermsAndConditionsAgreedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormTermsAndConditionsChanges>
}

export interface FormNotificationEmailUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormNotificationEmailChanges>
}

export interface FormSubmissionGuidanceUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormSubmissionGuidanceChanges>
}

export interface FormUploadedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormUploadedChanges>
}

export interface FormOfflineUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormOfflineChanges>
}

export interface FormOptionUpdatedMessageData extends FormMessageDataBase {
  changes: ChangesMessageData<FormOptionChanges>
}

export interface FormFileDownloadedMessageData {
  fileId: string
  filename: string
  fileLink: string
}

export interface ExcelGenerationMessageData {
  formId: string
  formName: string
  notificationEmail: string
}

export interface FormSecretBaseMessageData extends FormMessageDataBase {
  formId: string
  slug: string
  secretName: string
}

export interface FormDefinitionS3Meta {
  fileId: string
  filename: string
  s3Key: string
}

/**
 * What a single form update did to the form's submission email targets (the
 * `outputs` on the definition, surfaced to authors as "email actions").
 *
 * A `REPLACE_DRAFT` update carries the whole definition, so the audit message
 * would otherwise say nothing about which email address was added, amended or
 * removed. Collections that are empty are omitted, and the object as a whole is
 * absent from an update that left the outputs untouched.
 *
 * Validated by `formOutputChangesMessageData`.
 */
export interface FormOutputChanges {
  /**
   * Email targets the update introduced
   */
  added?: Output[]

  /**
   * Email targets the update amended, with the values either side of the change
   */
  updated?: ChangesMessageData<Output>[]

  /**
   * Email targets the update took away - either deleted directly by the author,
   * or removed as a consequence of deleting the condition they depended on
   */
  removed?: Output[]
}

export interface FormUpdatedMessageData extends FormMessageDataBase {
  requestType: FormDefinitionRequestType
  s3Meta?: FormDefinitionS3Meta

  /**
   * What this update did to the form's submission email targets. Absent when
   * the update did not touch them.
   *
   * A `DELETE_CONDITION` update reports the outputs that went with the
   * condition, so the removal is recorded against the action that caused it
   * rather than being left to be inferred from a neighbouring event.
   */
  outputChanges?: FormOutputChanges
}

export type FormMessageChangesData =
  | FormTitleUpdatedMessageData
  | FormOrganisationUpdatedMessageData
  | FormTeamNameUpdatedMessageData
  | FormTeamEmailUpdatedMessageData
  | FormSupportContactUpdatedMessageData
  | FormSupportPhoneUpdatedMessageData
  | FormSupportEmailUpdatedMessageData
  | FormSupportOnlineUpdatedMessageData
  | FormPrivacyNoticeUpdatedMessageData
  | FormTermsAndConditionsAgreedMessageData
  | FormNotificationEmailUpdatedMessageData
  | FormSubmissionGuidanceUpdatedMessageData
  | FormUploadedMessageData
  | FormOfflineUpdatedMessageData
  | FormOptionUpdatedMessageData

export type FormMessageActivitiesData =
  | FormCreatedMessageData
  | FormMessageDataBase
  | FormFileDownloadedMessageData

export interface EntitlementMessageData {
  userId: string
  displayName: string
  email: string
  roles: string[]
}

export interface AuthenticationMessageData {
  userId: string
  displayName: string
}

export interface AuditUser {
  id: string
  displayName: string
}

export interface IdentityMessageData {
  accountId?: string
  email?: string
  phone?: string
  purpose?: string
  uid?: string
  changed?: {
    old: string
    new: string
  }
  reason?: IdentityRecoveryNotMatchedReason
}

export interface FormsBackupRequestedMessageData {
  totalForms: number
  durationMs: number
}

export interface DlqActionMessageData {
  action: string
  messageId?: string
  beforeJson?: string
  afterJson?: string
}

export type MessageData =
  | FormMessageChangesData
  | FormMessageActivitiesData
  | FormUpdatedMessageData
  | EntitlementMessageData
  | AuthenticationMessageData
  | ExcelGenerationMessageData
  | FormFileDownloadedMessageData
  | FormsBackupRequestedMessageData
  | FormSecretBaseMessageData
  | DlqActionMessageData
  | IdentityMessageData

export interface MessageBase {
  schemaVersion: AuditEventMessageSchemaVersion
  category: AuditEventMessageCategory
  source: AuditEventMessageSource
  type: AuditEventMessageType
  entityId: string
  traceId?: string
  createdAt: Date
  createdBy: AuditUser
  data?: MessageData
  messageCreatedAt: Date
}

export interface ManagerMessageBase extends MessageBase {
  source: AuditEventMessageSource.FORMS_MANAGER
}
export interface DesignerMessageBase extends MessageBase {
  source: AuditEventMessageSource.FORMS_DESIGNER
}

export interface EntitlementMessageBase extends MessageBase {
  source: AuditEventMessageSource.ENTITLEMENT
}

export interface AuthenticationMessageBase extends MessageBase {
  source: AuditEventMessageSource.AUTHENTICATION
}

export interface IdentityMessageBase extends MessageBase {
  source: AuditEventMessageSource.FORMS_IDENTITY
}

export interface FormCreatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_CREATED
  data: FormCreatedMessageData
}

export interface FormTitleUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_TITLE_UPDATED
  data: FormTitleUpdatedMessageData
}

export interface FormOrganisationUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_ORGANISATION_UPDATED
  data: FormOrganisationUpdatedMessageData
}

export interface FormTeamNameUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_TEAM_NAME_UPDATED
  data: FormTeamNameUpdatedMessageData
}

export interface FormTeamEmailUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_TEAM_EMAIL_UPDATED
  data: FormTeamEmailUpdatedMessageData
}

export interface FormSupportContactUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUPPORT_CONTACT_UPDATED
  data: FormSupportContactUpdatedMessageData
}

export interface FormSupportPhoneUpdatedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUPPORT_PHONE_UPDATED
  data: FormSupportPhoneUpdatedMessageData
}

export interface FormSupportEmailUpdatedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUPPORT_EMAIL_UPDATED
  data: FormSupportEmailUpdatedMessageData
}

export interface FormSupportOnlineUpdatedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUPPORT_ONLINE_UPDATED
  data: FormSupportOnlineUpdatedMessageData
}

export interface FormPrivacyNoticeUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_PRIVACY_NOTICE_UPDATED
  source: AuditEventMessageSource.FORMS_MANAGER
  data: FormPrivacyNoticeUpdatedMessageData
}

export interface FormTermsAndConditionsAgreedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_TERMS_AND_CONDITIONS_AGREED
  source: AuditEventMessageSource.FORMS_MANAGER
  data: FormTermsAndConditionsAgreedMessageData
}

export interface FormNotificationEmailUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_NOTIFICATION_EMAIL_UPDATED
  source: AuditEventMessageSource.FORMS_MANAGER
  data: FormNotificationEmailUpdatedMessageData
}

export interface FormSubmissionGuidanceUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUBMISSION_GUIDANCE_UPDATED
  source: AuditEventMessageSource.FORMS_MANAGER
  data: FormSubmissionGuidanceUpdatedMessageData
}

export interface FormUploadedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_JSON_UPLOADED
  data: FormUploadedMessageData
}

export interface FormDownloadedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_JSON_DOWNLOADED
  data: FormMessageDataBase
}

export interface FormFileDownloadSuccessMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_FILE_DOWNLOAD_SUCCESS
  data: FormFileDownloadedMessageData
}

export interface FormFileDownloadFailureMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_FILE_DOWNLOAD_FAILURE
  data: FormFileDownloadedMessageData
}

export interface FormDraftCreatedFromLiveMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_DRAFT_CREATED_FROM_LIVE
}

export interface FormLiveCreatedFromDraftMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_LIVE_CREATED_FROM_DRAFT
}

export interface FormDraftDeletedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_DRAFT_DELETED
}

export interface FormMigratedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_MIGRATED
}

export interface FormCopiedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_COPIED
  data: FormCopiedMessageData
}

export interface FormUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_UPDATED
  data: FormUpdatedMessageData
}

export interface FormOfflineUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_OFFLINE_UPDATED
  data: FormOfflineUpdatedMessageData
}

export interface FormOptionUpdatedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_OPTION_UPDATED
  data: FormOptionUpdatedMessageData
}

export interface EntitlementCreatedMessage extends EntitlementMessageBase {
  category: AuditEventMessageCategory.ENTITLEMENT
  type: AuditEventMessageType.ENTITLEMENT_CREATED
  data: EntitlementMessageData
}

export interface EntitlementUpdatedMessage extends EntitlementMessageBase {
  category: AuditEventMessageCategory.ENTITLEMENT
  type: AuditEventMessageType.ENTITLEMENT_UPDATED
  data: EntitlementMessageData
}

export interface EntitlementDeletedMessage extends EntitlementMessageBase {
  category: AuditEventMessageCategory.ENTITLEMENT
  type: AuditEventMessageType.ENTITLEMENT_DELETED
  data: EntitlementMessageData
}

export interface AuthenticationLoginMessage extends AuthenticationMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.AUTHENTICATION_LOGIN
  data: AuthenticationMessageData
}

export interface AuthenticationLogoutManualMessage extends AuthenticationMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.AUTHENTICATION_LOGOUT_MANUAL
  data: AuthenticationMessageData
}

export interface AuthenticationLogoutAutoMessage extends AuthenticationMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.AUTHENTICATION_LOGOUT_AUTO
  data: AuthenticationMessageData
}

export interface AuthenticationLogoutDifferentDeviceMessage extends AuthenticationMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.AUTHENTICATION_LOGOUT_DIFFERENT_DEVICE
  data: AuthenticationMessageData
}

export interface FormSubmissionExcelRequestedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SUBMISSION_EXCEL_REQUESTED
  data: ExcelGenerationMessageData
}

export interface FormCsatExcelRequestedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_CSAT_EXCEL_REQUESTED
  data: ExcelGenerationMessageData
}

export interface PlatformCsatExcelRequestedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.PLATFORM_CSAT_EXCEL_REQUESTED
  data: ExcelGenerationMessageData
}

export interface PlatformMetricsDownloadRequestedMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.PLATFORM_METRICS_DOWNLOAD_REQUESTED
}

export interface FormsBackupRequestedMessage extends DesignerMessageBase {
  type: AuditEventMessageType.FORMS_BACKUP_REQUESTED
  data: FormsBackupRequestedMessageData
}

export interface DlqActionMessage extends DesignerMessageBase {
  category: AuditEventMessageCategory.OPERATIONS
  type: AuditEventMessageType.DLQ_ACTION
  data: DlqActionMessageData
}

export interface FormSecretDeletedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SECRET_DELETED
  data: FormSecretBaseMessageData
}

export interface FormSecretSavedMessage extends ManagerMessageBase {
  category: AuditEventMessageCategory.FORM
  type: AuditEventMessageType.FORM_SECRET_SAVED
  data: FormSecretBaseMessageData
}

export interface IdentitySignInSuccessfulMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_SIGN_IN_SUCCESSFUL
  data: IdentityMessageData
}

export interface IdentitySignOutMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_SIGN_OUT
  data: IdentityMessageData
}

export interface IdentityRegistrationMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_REGISTRATION
  data: IdentityMessageData
}

export interface IdentityTooManyOtpsRequestedMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_TOO_MANY_OTPS_REQUESTED
  data: IdentityMessageData
}

export interface IdentityIncorrectCodeEnteredMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_INCORRECT_CODE_ENTERED
  data: IdentityMessageData
}

export interface IdentityIncorrectCodeLockoutMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_INCORRECT_CODE_LOCKOUT
  data: IdentityMessageData
}

export interface IdentityAccountDeletionMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_ACCOUNT_DELETION
  data: IdentityMessageData
}

export interface IdentityEmailAddressUpdatedMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_EMAIL_ADDRESS_UPDATED
  data: IdentityMessageData
}

export interface IdentityPhoneNumberUpdatedMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_PHONE_NUMBER_UPDATED
  data: IdentityMessageData
}

/**
 * A user who could not access the email address on their account proved
 * they hold the account's phone number and changed the email address.
 * `data.phone` is the phone number the security code was sent to, and
 * `data.changed` holds the old and new email addresses.
 */
export interface IdentityAccountRecoveredMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_ACCOUNT_RECOVERED
  data: IdentityMessageData
}

/**
 * The email address and phone number entered to recover an account did not
 * match an account, so no security code was sent. `data.uid` is the
 * interaction and `data.reason` says which detail did not match. The details
 * as entered are not included: they are unverified and may belong to someone
 * else.
 */
export interface IdentityRecoveryDetailsNotMatchedMessage extends IdentityMessageBase {
  category: AuditEventMessageCategory.AUTHENTICATION
  type: AuditEventMessageType.IDENTITY_RECOVERY_DETAILS_NOT_MATCHED
  data: IdentityMessageData
}

export type AuditMessage =
  | FormCreatedMessage
  | FormTitleUpdatedMessage
  | FormOrganisationUpdatedMessage
  | FormTeamNameUpdatedMessage
  | FormTeamEmailUpdatedMessage
  | FormSupportContactUpdatedMessage
  | FormSupportPhoneUpdatedMessage
  | FormSupportEmailUpdatedMessage
  | FormSupportOnlineUpdatedMessage
  | FormPrivacyNoticeUpdatedMessage
  | FormTermsAndConditionsAgreedMessage
  | FormNotificationEmailUpdatedMessage
  | FormSubmissionGuidanceUpdatedMessage
  | FormUploadedMessage
  | FormDownloadedMessage
  | FormFileDownloadSuccessMessage
  | FormFileDownloadFailureMessage
  | FormDraftCreatedFromLiveMessage
  | FormLiveCreatedFromDraftMessage
  | FormDraftDeletedMessage
  | FormMigratedMessage
  | FormUpdatedMessage
  | FormCopiedMessage
  | FormOfflineUpdatedMessage
  | FormOptionUpdatedMessage
  | EntitlementCreatedMessage
  | EntitlementUpdatedMessage
  | EntitlementDeletedMessage
  | AuthenticationLoginMessage
  | AuthenticationLogoutManualMessage
  | AuthenticationLogoutAutoMessage
  | AuthenticationLogoutDifferentDeviceMessage
  | FormSubmissionExcelRequestedMessage
  | FormCsatExcelRequestedMessage
  | PlatformCsatExcelRequestedMessage
  | PlatformMetricsDownloadRequestedMessage
  | FormsBackupRequestedMessage
  | FormSecretDeletedMessage
  | FormSecretSavedMessage
  | DlqActionMessage
  | IdentitySignInSuccessfulMessage
  | IdentitySignOutMessage
  | IdentityRegistrationMessage
  | IdentityTooManyOtpsRequestedMessage
  | IdentityIncorrectCodeEnteredMessage
  | IdentityIncorrectCodeLockoutMessage
  | IdentityAccountDeletionMessage
  | IdentityEmailAddressUpdatedMessage
  | IdentityPhoneNumberUpdatedMessage
  | IdentityAccountRecoveredMessage
  | IdentityRecoveryDetailsNotMatchedMessage

export interface AuditEvent {
  message: AuditMessage
}

export interface AuditMetaBase {
  messageId: string
  recordCreatedAt: Date
}

export interface AuditInputMeta extends AuditMetaBase {
  id: string
}

export type AuditRecordInput = AuditMessage & AuditMetaBase

export type AuditRecord = AuditMessage & AuditInputMeta

export interface MessageBody {
  Message: string
}

/**
 * Consolidated audit record that represents multiple grouped events.
 * Combines AuditRecord with consolidation metadata.
 */
export type ConsolidatedAuditRecord = AuditRecord & {
  /** Number of events consolidated into this record */
  consolidatedCount: number
  /** Timestamp of the earliest event in the group */
  consolidatedFrom: Date
  /** Timestamp of the latest event in the group */
  consolidatedTo: Date
}
