// @ts-ignore
import type * as HttpClient from "@effect/platform/HttpClient"
import * as HttpClientError from "@effect/platform/HttpClientError"
import * as HttpClientRequest from "@effect/platform/HttpClientRequest"
import * as HttpClientResponse from "@effect/platform/HttpClientResponse"
import * as Data from "effect/Data"
import * as Effect from "effect/Effect"
import type { ParseError } from "effect/ParseResult"
import * as S from "effect/Schema"

/**
 * ActivityPub type
 */
export class ActivityPub extends S.Class<ActivityPub>("ActivityPub")({
  "@context": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ForgeLike activity data type
 */
export class ForgeLike extends S.Record({ key: S.String, value: S.Unknown }) {
}

export class AdminCronListParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Cron represents a Cron task
 */
export class Cron extends S.Class<Cron>("Cron")({
  "exec_times": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "next": S.optionalWith(S.String, { nullable: true }),
  "prev": S.optionalWith(S.String, { nullable: true }),
  "schedule": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminCronList200 extends S.Array(Cron) {
}

export class APIForbiddenError extends S.Class<APIForbiddenError>("APIForbiddenError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class APINotFound extends S.Class<APINotFound>("APINotFound")({
  "errors": S.optionalWith(S.Array(S.String), { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminGetAllEmailsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Email an email address belonging to a user
 */
export class Email extends S.Class<Email>("Email")({
  "email": S.optionalWith(S.String, { nullable: true }),
  "primary": S.optionalWith(S.Boolean, { nullable: true }),
  "user_id": S.optionalWith(S.Int, { nullable: true }),
  "username": S.optionalWith(S.String, { nullable: true }),
  "verified": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class AdminGetAllEmails200 extends S.Array(Email) {
}

export class AdminSearchEmailsParams extends S.Struct({
  "q": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class AdminSearchEmails200 extends S.Array(Email) {
}

export class AdminListHooksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Hook a hook is a web hook when one repository changed
 */
export class Hook extends S.Class<Hook>("Hook")({
  "active": S.optionalWith(S.Boolean, { nullable: true }),
  "authorization_header": S.optionalWith(S.String, { nullable: true }),
  "branch_filter": S.optionalWith(S.String, { nullable: true }),
  /**
   * Deprecated: use Metadata instead
   */
  "config": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  "content_type": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "events": S.optionalWith(S.Array(S.String), { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminListHooks200 extends S.Array(Hook) {
}

export class AdminGetAllOrgsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Organization represents an organization
 */
export class Organization extends S.Class<Organization>("Organization")({
  "avatar_url": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "email": S.optionalWith(S.String, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "location": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "repo_admin_change_team_access": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * deprecated
   */
  "username": S.optionalWith(S.String, { nullable: true }),
  "visibility": S.optionalWith(S.String, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminGetAllOrgs200 extends S.Array(Organization) {
}

/**
 * QuotaRuleInfo contains information about a quota rule
 */
export class QuotaRuleInfo extends S.Class<QuotaRuleInfo>("QuotaRuleInfo")({
  /**
   * The limit set by the rule
   */
  "limit": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Name of the rule (only shown to admins)
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Subjects the rule affects
   */
  "subjects": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * QuotaGroup represents a quota group
 */
export class QuotaGroup extends S.Class<QuotaGroup>("QuotaGroup")({
  /**
   * Name of the group
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Rules associated with the group
   */
  "rules": S.optionalWith(S.Array(QuotaRuleInfo), { nullable: true })
}) {
}

/**
 * QuotaGroupList represents a list of quota groups
 */
export class QuotaGroupList extends S.Array(QuotaGroup) {
}

/**
 * CreateQuotaRuleOptions represents the options for creating a quota rule
 */
export class CreateQuotaRuleOptions extends S.Class<CreateQuotaRuleOptions>("CreateQuotaRuleOptions")({
  /**
   * The limit set by the rule
   */
  "limit": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Name of the rule to create
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * The subjects affected by the rule
   */
  "subjects": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * CreateQutaGroupOptions represents the options for creating a quota group
 */
export class CreateQuotaGroupOptions extends S.Class<CreateQuotaGroupOptions>("CreateQuotaGroupOptions")({
  /**
   * Name of the quota group to create
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Rules to add to the newly created group.
   * If a rule does not exist, it will be created.
   */
  "rules": S.optionalWith(S.Array(CreateQuotaRuleOptions), { nullable: true })
}) {
}

/**
 * APIError is an api error with a message
 */
export class APIError extends S.Class<APIError>("APIError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class APIValidationError extends S.Class<APIValidationError>("APIValidationError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * User represents a user
 */
export class User extends S.Class<User>("User")({
  /**
   * Is user active
   */
  "active": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * URL to the user's avatar
   */
  "avatar_url": S.optionalWith(S.String, { nullable: true }),
  "created": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's description
   */
  "description": S.optionalWith(S.String, { nullable: true }),
  "email": S.optionalWith(S.String, { nullable: true }),
  /**
   * user counts
   */
  "followers_count": S.optionalWith(S.Int, { nullable: true }),
  "following_count": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the user's full name
   */
  "full_name": S.optionalWith(S.String, { nullable: true }),
  /**
   * URL to the user's profile page
   */
  "html_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's id
   */
  "id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Is the user an administrator
   */
  "is_admin": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * User locale
   */
  "language": S.optionalWith(S.String, { nullable: true }),
  "last_login": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's location
   */
  "location": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's username
   */
  "login": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's authentication sign-in name.
   */
  "login_name": S.optionalWith(S.String, { nullable: true, default: () => "empty" as const }),
  /**
   * Is user login prohibited
   */
  "prohibit_login": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * the user's pronouns
   */
  "pronouns": S.optionalWith(S.String, { nullable: true }),
  /**
   * Is user restricted
   */
  "restricted": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * The ID of the user's Authentication Source
   */
  "source_id": S.optionalWith(S.Int, { nullable: true }),
  "starred_repos_count": S.optionalWith(S.Int, { nullable: true }),
  /**
   * User visibility level option: public, limited, private
   */
  "visibility": S.optionalWith(S.String, { nullable: true }),
  /**
   * the user's website
   */
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminListUsersInQuotaGroup200 extends S.Array(User) {
}

export class AdminListQuotaRules200 extends S.Array(QuotaRuleInfo) {
}

/**
 * EditQuotaRuleOptions represents the options for editing a quota rule
 */
export class EditQuotaRuleOptions extends S.Class<EditQuotaRuleOptions>("EditQuotaRuleOptions")({
  /**
   * The limit set by the rule
   */
  "limit": S.optionalWith(S.Int, { nullable: true }),
  /**
   * The subjects affected by the rule
   */
  "subjects": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class AdminSearchRunJobsParams extends S.Struct({
  "labels": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ActionRunJob represents a job of a run
 */
export class ActionRunJob extends S.Class<ActionRunJob>("ActionRunJob")({
  /**
   * the action run job id
   */
  "id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the action run job name
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * the action run job needed ids
   */
  "needs": S.optionalWith(S.Array(S.String), { nullable: true }),
  /**
   * the owner id
   */
  "owner_id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the repository id
   */
  "repo_id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the action run job labels to run on
   */
  "runs_on": S.optionalWith(S.Array(S.String), { nullable: true }),
  /**
   * the action run job status
   */
  "status": S.optionalWith(S.String, { nullable: true }),
  /**
   * the action run job latest task id
   */
  "task_id": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class AdminSearchRunJobs200 extends S.Array(ActionRunJob) {
}

export class AdminUnadoptedListParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "pattern": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminUnadoptedList200 extends S.Array(S.String) {
}

export class AdminSearchUsersParamsSort
  extends S.Literal("oldest", "newest", "alphabetically", "reversealphabetically", "recentupdate", "leastupdate")
{
}

export class AdminSearchUsersParams extends S.Struct({
  "source_id": S.optionalWith(S.Int, { nullable: true }),
  "login_name": S.optionalWith(S.String, { nullable: true }),
  "sort": S.optionalWith(AdminSearchUsersParamsSort, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class AdminSearchUsers200 extends S.Array(User) {
}

/**
 * CreateUserOption create user options
 */
export class CreateUserOption extends S.Class<CreateUserOption>("CreateUserOption")({
  /**
   * For explicitly setting the user creation timestamp. Useful when users are
   * migrated from other systems. When omitted, the user's creation timestamp
   * will be set to "now".
   */
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "email": S.String,
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "login_name": S.optionalWith(S.String, { nullable: true }),
  "must_change_password": S.optionalWith(S.Boolean, { nullable: true }),
  "password": S.optionalWith(S.String, { nullable: true }),
  "restricted": S.optionalWith(S.Boolean, { nullable: true }),
  "send_notify": S.optionalWith(S.Boolean, { nullable: true }),
  "source_id": S.optionalWith(S.Int, { nullable: true }),
  "username": S.String,
  "visibility": S.optionalWith(S.String, { nullable: true })
}) {
}

export class AdminDeleteUserParams extends S.Struct({
  "purge": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * EditUserOption edit user options
 */
export class EditUserOption extends S.Class<EditUserOption>("EditUserOption")({
  "active": S.optionalWith(S.Boolean, { nullable: true }),
  "admin": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_create_organization": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_git_hook": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_import_local": S.optionalWith(S.Boolean, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "email": S.optionalWith(S.String, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "location": S.optionalWith(S.String, { nullable: true }),
  "login_name": S.optionalWith(S.String, { nullable: true }),
  "max_repo_creation": S.optionalWith(S.Int, { nullable: true }),
  "must_change_password": S.optionalWith(S.Boolean, { nullable: true }),
  "password": S.optionalWith(S.String, { nullable: true }),
  "prohibit_login": S.optionalWith(S.Boolean, { nullable: true }),
  "pronouns": S.optionalWith(S.String, { nullable: true }),
  "restricted": S.optionalWith(S.Boolean, { nullable: true }),
  "source_id": S.optionalWith(S.Int, { nullable: true }),
  "visibility": S.optionalWith(S.String, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * PublicKey publickey is a user key to push code to repository
 */
export class PublicKey extends S.Class<PublicKey>("PublicKey")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "fingerprint": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "key": S.optionalWith(S.String, { nullable: true }),
  "key_type": S.optionalWith(S.String, { nullable: true }),
  "read_only": S.optionalWith(S.Boolean, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

/**
 * QuotaUsedSizeAssetsAttachments represents the size-based attachment quota usage of a user
 */
export class QuotaUsedSizeAssetsAttachments
  extends S.Class<QuotaUsedSizeAssetsAttachments>("QuotaUsedSizeAssetsAttachments")({
    /**
     * Storage size used for the user's issue & comment attachments
     */
    "issues": S.optionalWith(S.Int, { nullable: true }),
    /**
     * Storage size used for the user's release attachments
     */
    "releases": S.optionalWith(S.Int, { nullable: true })
  })
{
}

/**
 * QuotaUsedSizeAssetsPackages represents the size-based package quota usage of a user
 */
export class QuotaUsedSizeAssetsPackages extends S.Class<QuotaUsedSizeAssetsPackages>("QuotaUsedSizeAssetsPackages")({
  /**
   * Storage suze used for the user's packages
   */
  "all": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedSizeAssets represents the size-based asset usage of a user
 */
export class QuotaUsedSizeAssets extends S.Class<QuotaUsedSizeAssets>("QuotaUsedSizeAssets")({
  /**
   * Storage size used for the user's artifacts
   */
  "artifacts": S.optionalWith(S.Int, { nullable: true }),
  "attachments": S.optionalWith(QuotaUsedSizeAssetsAttachments, { nullable: true }),
  "packages": S.optionalWith(QuotaUsedSizeAssetsPackages, { nullable: true })
}) {
}

/**
 * QuotaUsedSizeGit represents the size-based git (lfs) quota usage of a user
 */
export class QuotaUsedSizeGit extends S.Class<QuotaUsedSizeGit>("QuotaUsedSizeGit")({
  /**
   * Storage size of the user's Git LFS objects
   */
  "LFS": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedSizeRepos represents the size-based repository quota usage of a user
 */
export class QuotaUsedSizeRepos extends S.Class<QuotaUsedSizeRepos>("QuotaUsedSizeRepos")({
  /**
   * Storage size of the user's private repositories
   */
  "private": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Storage size of the user's public repositories
   */
  "public": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedSize represents the size-based quota usage of a user
 */
export class QuotaUsedSize extends S.Class<QuotaUsedSize>("QuotaUsedSize")({
  "assets": S.optionalWith(QuotaUsedSizeAssets, { nullable: true }),
  "git": S.optionalWith(QuotaUsedSizeGit, { nullable: true }),
  "repos": S.optionalWith(QuotaUsedSizeRepos, { nullable: true })
}) {
}

/**
 * QuotaUsed represents the quota usage of a user
 */
export class QuotaUsed extends S.Class<QuotaUsed>("QuotaUsed")({
  "size": S.optionalWith(QuotaUsedSize, { nullable: true })
}) {
}

/**
 * QuotaInfo represents information about a user's quota
 */
export class QuotaInfo extends S.Class<QuotaInfo>("QuotaInfo")({
  "groups": S.optionalWith(QuotaGroupList, { nullable: true }),
  "used": S.optionalWith(QuotaUsed, { nullable: true })
}) {
}

/**
 * SetUserQuotaGroupsOptions represents the quota groups of a user
 */
export class SetUserQuotaGroupsOptions extends S.Class<SetUserQuotaGroupsOptions>("SetUserQuotaGroupsOptions")({
  /**
   * Quota groups the user shall have
   */
  "groups": S.Array(S.String)
}) {
}

/**
 * RenameUserOption options when renaming a user
 */
export class RenameUserOption extends S.Class<RenameUserOption>("RenameUserOption")({
  /**
   * New username for this user. This name cannot be in use yet by any other user.
   */
  "new_username": S.String
}) {
}

/**
 * ObjectFormatName of the underlying git repository
 */
export class CreateRepoOptionObjectFormatName extends S.Literal("sha1", "sha256") {
}

/**
 * TrustModel of the repository
 */
export class CreateRepoOptionTrustModel
  extends S.Literal("default", "collaborator", "committer", "collaboratorcommitter")
{
}

/**
 * CreateRepoOption options when creating repository
 */
export class CreateRepoOption extends S.Class<CreateRepoOption>("CreateRepoOption")({
  /**
   * Whether the repository should be auto-initialized?
   */
  "auto_init": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * DefaultBranch of the repository (used when initializes and in template)
   */
  "default_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * Description of the repository to create
   */
  "description": S.optionalWith(S.String, { nullable: true }),
  /**
   * Gitignores to use
   */
  "gitignores": S.optionalWith(S.String, { nullable: true }),
  /**
   * Label-Set to use
   */
  "issue_labels": S.optionalWith(S.String, { nullable: true }),
  /**
   * License to use
   */
  "license": S.optionalWith(S.String, { nullable: true }),
  /**
   * Name of the repository to create
   */
  "name": S.String,
  /**
   * ObjectFormatName of the underlying git repository
   */
  "object_format_name": S.optionalWith(CreateRepoOptionObjectFormatName, { nullable: true }),
  /**
   * Whether the repository is private
   */
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Readme of the repository to create
   */
  "readme": S.optionalWith(S.String, { nullable: true }),
  /**
   * Whether the repository is template
   */
  "template": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * TrustModel of the repository
   */
  "trust_model": S.optionalWith(CreateRepoOptionTrustModel, { nullable: true })
}) {
}

/**
 * ExternalTracker represents settings for external tracker
 */
export class ExternalTracker extends S.Class<ExternalTracker>("ExternalTracker")({
  /**
   * External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.
   */
  "external_tracker_format": S.optionalWith(S.String, { nullable: true }),
  /**
   * External Issue Tracker issue regular expression
   */
  "external_tracker_regexp_pattern": S.optionalWith(S.String, { nullable: true }),
  /**
   * External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`
   */
  "external_tracker_style": S.optionalWith(S.String, { nullable: true }),
  /**
   * URL of external issue tracker.
   */
  "external_tracker_url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ExternalWiki represents setting for external wiki
 */
export class ExternalWiki extends S.Class<ExternalWiki>("ExternalWiki")({
  /**
   * URL of external wiki.
   */
  "external_wiki_url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * InternalTracker represents settings for internal tracker
 */
export class InternalTracker extends S.Class<InternalTracker>("InternalTracker")({
  /**
   * Let only contributors track time (Built-in issue tracker)
   */
  "allow_only_contributors_to_track_time": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Enable dependencies for issues and pull requests (Built-in issue tracker)
   */
  "enable_issue_dependencies": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Enable time tracking (Built-in issue tracker)
   */
  "enable_time_tracker": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * ObjectFormatName of the underlying git repository
 */
export class RepositoryObjectFormatName extends S.Literal("sha1", "sha256") {
}

/**
 * Permission represents a set of permissions
 */
export class Permission extends S.Class<Permission>("Permission")({
  "admin": S.optionalWith(S.Boolean, { nullable: true }),
  "pull": S.optionalWith(S.Boolean, { nullable: true }),
  "push": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class TeamPermission extends S.Literal("none", "read", "write", "admin", "owner") {
}

/**
 * Team represents a team in an organization
 */
export class Team extends S.Class<Team>("Team")({
  "can_create_org_repo": S.optionalWith(S.Boolean, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "includes_all_repositories": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "organization": S.optionalWith(Organization, { nullable: true }),
  "permission": S.optionalWith(TeamPermission, { nullable: true }),
  "units": S.optionalWith(S.Array(S.String), { nullable: true }),
  "units_map": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true })
}) {
}

/**
 * RepoTransfer represents a pending repo transfer
 */
export class RepoTransfer extends S.Class<RepoTransfer>("RepoTransfer")({
  "doer": S.optionalWith(User, { nullable: true }),
  "recipient": S.optionalWith(User, { nullable: true }),
  "teams": S.optionalWith(S.Array(Team), { nullable: true })
}) {
}

/**
 * Repository represents a repository
 */
export class Repository extends S.Class<Repository>("Repository")({
  "allow_fast_forward_only_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_merge_commits": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_rebase": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_rebase_explicit": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_rebase_update": S.optionalWith(S.Boolean, { nullable: true }),
  "allow_squash_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "archived": S.optionalWith(S.Boolean, { nullable: true }),
  "archived_at": S.optionalWith(S.String, { nullable: true }),
  "avatar_url": S.optionalWith(S.String, { nullable: true }),
  "clone_url": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "default_allow_maintainer_edit": S.optionalWith(S.Boolean, { nullable: true }),
  "default_branch": S.optionalWith(S.String, { nullable: true }),
  "default_delete_branch_after_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "default_merge_style": S.optionalWith(S.String, { nullable: true }),
  "default_update_style": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "empty": S.optionalWith(S.Boolean, { nullable: true }),
  "external_tracker": S.optionalWith(ExternalTracker, { nullable: true }),
  "external_wiki": S.optionalWith(ExternalWiki, { nullable: true }),
  "fork": S.optionalWith(S.Boolean, { nullable: true }),
  "forks_count": S.optionalWith(S.Int, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "globally_editable_wiki": S.optionalWith(S.Boolean, { nullable: true }),
  "has_actions": S.optionalWith(S.Boolean, { nullable: true }),
  "has_issues": S.optionalWith(S.Boolean, { nullable: true }),
  "has_packages": S.optionalWith(S.Boolean, { nullable: true }),
  "has_projects": S.optionalWith(S.Boolean, { nullable: true }),
  "has_pull_requests": S.optionalWith(S.Boolean, { nullable: true }),
  "has_releases": S.optionalWith(S.Boolean, { nullable: true }),
  "has_wiki": S.optionalWith(S.Boolean, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "ignore_whitespace_conflicts": S.optionalWith(S.Boolean, { nullable: true }),
  "internal": S.optionalWith(S.Boolean, { nullable: true }),
  "internal_tracker": S.optionalWith(InternalTracker, { nullable: true }),
  "language": S.optionalWith(S.String, { nullable: true }),
  "languages_url": S.optionalWith(S.String, { nullable: true }),
  "link": S.optionalWith(S.String, { nullable: true }),
  "mirror": S.optionalWith(S.Boolean, { nullable: true }),
  "mirror_interval": S.optionalWith(S.String, { nullable: true }),
  "mirror_updated": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * ObjectFormatName of the underlying git repository
   */
  "object_format_name": S.optionalWith(RepositoryObjectFormatName, { nullable: true }),
  "open_issues_count": S.optionalWith(S.Int, { nullable: true }),
  "open_pr_counter": S.optionalWith(S.Int, { nullable: true }),
  "original_url": S.optionalWith(S.String, { nullable: true }),
  "owner": S.optionalWith(User, { nullable: true }),
  "parent": S.optionalWith(Repository, { nullable: true }),
  "permissions": S.optionalWith(Permission, { nullable: true }),
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  "release_counter": S.optionalWith(S.Int, { nullable: true }),
  "repo_transfer": S.optionalWith(RepoTransfer, { nullable: true }),
  "size": S.optionalWith(S.Int, { nullable: true }),
  "ssh_url": S.optionalWith(S.String, { nullable: true }),
  "stars_count": S.optionalWith(S.Int, { nullable: true }),
  "template": S.optionalWith(S.Boolean, { nullable: true }),
  "topics": S.optionalWith(S.Array(S.String), { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "watchers_count": S.optionalWith(S.Int, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true }),
  "wiki_branch": S.optionalWith(S.String, { nullable: true })
}) {
}

export class ListGitignoresTemplates200 extends S.Array(S.String) {
}

/**
 * GitignoreTemplateInfo name and text of a gitignore template
 */
export class GitignoreTemplateInfo extends S.Class<GitignoreTemplateInfo>("GitignoreTemplateInfo")({
  "name": S.optionalWith(S.String, { nullable: true }),
  "source": S.optionalWith(S.String, { nullable: true })
}) {
}

export class ListLabelTemplates200 extends S.Array(S.String) {
}

/**
 * LabelTemplate info of a Label template
 */
export class LabelTemplate extends S.Class<LabelTemplate>("LabelTemplate")({
  "color": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "exclusive": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class GetLabelTemplateInfo200 extends S.Array(LabelTemplate) {
}

/**
 * LicensesListEntry is used for the API
 */
export class LicensesTemplateListEntry extends S.Class<LicensesTemplateListEntry>("LicensesTemplateListEntry")({
  "key": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class ListLicenseTemplates200 extends S.Array(LicensesTemplateListEntry) {
}

/**
 * LicensesInfo contains information about a License
 */
export class LicenseTemplateInfo extends S.Class<LicenseTemplateInfo>("LicenseTemplateInfo")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "implementation": S.optionalWith(S.String, { nullable: true }),
  "key": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * MarkdownOption markdown options
 */
export class MarkdownOption extends S.Class<MarkdownOption>("MarkdownOption")({
  /**
   * Context to render
   *
   * in: body
   */
  "Context": S.optionalWith(S.String, { nullable: true }),
  /**
   * Mode to render (comment, gfm, markdown)
   *
   * in: body
   */
  "Mode": S.optionalWith(S.String, { nullable: true }),
  /**
   * Text markdown to render
   *
   * in: body
   */
  "Text": S.optionalWith(S.String, { nullable: true }),
  /**
   * Is it a wiki page ?
   *
   * in: body
   */
  "Wiki": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RenderMarkdown200 extends S.String {
}

export class RenderMarkdownRaw200 extends S.String {
}

/**
 * MarkupOption markup options
 */
export class MarkupOption extends S.Class<MarkupOption>("MarkupOption")({
  /**
   * The current branch path where the form gets posted
   *
   * in: body
   */
  "BranchPath": S.optionalWith(S.String, { nullable: true }),
  /**
   * Context to render
   *
   * in: body
   */
  "Context": S.optionalWith(S.String, { nullable: true }),
  /**
   * File path for detecting extension in file mode
   *
   * in: body
   */
  "FilePath": S.optionalWith(S.String, { nullable: true }),
  /**
   * Mode to render (comment, gfm, markdown, file)
   *
   * in: body
   */
  "Mode": S.optionalWith(S.String, { nullable: true }),
  /**
   * Text markup to render
   *
   * in: body
   */
  "Text": S.optionalWith(S.String, { nullable: true }),
  /**
   * Is it a wiki page ?
   *
   * in: body
   */
  "Wiki": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RenderMarkup200 extends S.String {
}

/**
 * NodeInfoServices contains the third party sites this server can connect to via their application API
 */
export class NodeInfoServices extends S.Class<NodeInfoServices>("NodeInfoServices")({
  "inbound": S.optionalWith(S.Array(S.String), { nullable: true }),
  "outbound": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * NodeInfoSoftware contains Metadata about server software in use
 */
export class NodeInfoSoftware extends S.Class<NodeInfoSoftware>("NodeInfoSoftware")({
  "homepage": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "repository": S.optionalWith(S.String, { nullable: true }),
  "version": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * NodeInfoUsageUsers contains statistics about the users of this server
 */
export class NodeInfoUsageUsers extends S.Class<NodeInfoUsageUsers>("NodeInfoUsageUsers")({
  "activeHalfyear": S.optionalWith(S.Int, { nullable: true }),
  "activeMonth": S.optionalWith(S.Int, { nullable: true }),
  "total": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * NodeInfoUsage contains usage statistics for this server
 */
export class NodeInfoUsage extends S.Class<NodeInfoUsage>("NodeInfoUsage")({
  "localComments": S.optionalWith(S.Int, { nullable: true }),
  "localPosts": S.optionalWith(S.Int, { nullable: true }),
  "users": S.optionalWith(NodeInfoUsageUsers, { nullable: true })
}) {
}

/**
 * NodeInfo contains standardized way of exposing metadata about a server running one of the distributed social networks
 */
export class NodeInfo extends S.Class<NodeInfo>("NodeInfo")({
  "metadata": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  "openRegistrations": S.optionalWith(S.Boolean, { nullable: true }),
  "protocols": S.optionalWith(S.Array(S.String), { nullable: true }),
  "services": S.optionalWith(NodeInfoServices, { nullable: true }),
  "software": S.optionalWith(NodeInfoSoftware, { nullable: true }),
  "usage": S.optionalWith(NodeInfoUsage, { nullable: true }),
  "version": S.optionalWith(S.String, { nullable: true })
}) {
}

export class NotifyGetListParams extends S.Struct({
  "all": S.optionalWith(S.Boolean, { nullable: true }),
  "status-types": S.optionalWith(S.Array(S.String), { nullable: true }),
  "subject-type": S.optionalWith(S.Array(S.Literal("issue", "pull", "commit", "repository")), { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * StateType issue state type
 */
export class StateType extends S.String {
}

/**
 * NotifySubjectType represent type of notification subject
 */
export class NotifySubjectType extends S.String {
}

/**
 * NotificationSubject contains the notification subject (Issue/Pull/Commit)
 */
export class NotificationSubject extends S.Class<NotificationSubject>("NotificationSubject")({
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "latest_comment_html_url": S.optionalWith(S.String, { nullable: true }),
  "latest_comment_url": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(StateType, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "type": S.optionalWith(NotifySubjectType, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * NotificationThread expose Notification on API
 */
export class NotificationThread extends S.Class<NotificationThread>("NotificationThread")({
  "id": S.optionalWith(S.Int, { nullable: true }),
  "pinned": S.optionalWith(S.Boolean, { nullable: true }),
  "repository": S.optionalWith(Repository, { nullable: true }),
  "subject": S.optionalWith(NotificationSubject, { nullable: true }),
  "unread": S.optionalWith(S.Boolean, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class NotifyGetList200 extends S.Array(NotificationThread) {
}

export class NotifyReadListParams extends S.Struct({
  "last_read_at": S.optionalWith(S.String, { nullable: true }),
  "all": S.optionalWith(S.String, { nullable: true }),
  "status-types": S.optionalWith(S.Array(S.String), { nullable: true }),
  "to-status": S.optionalWith(S.String, { nullable: true })
}) {
}

export class NotifyReadList205 extends S.Array(NotificationThread) {
}

/**
 * NotificationCount number of unread notifications
 */
export class NotificationCount extends S.Class<NotificationCount>("NotificationCount")({
  "new": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class NotifyReadThreadParams extends S.Struct({
  "to-status": S.optionalWith(S.String, { nullable: true, default: () => "read" as const })
}) {
}

export class OrgGetAllParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgGetAll200 extends S.Array(Organization) {
}

/**
 * possible values are `public`, `limited` or `private`
 */
export class EditOrgOptionVisibility extends S.Literal("public", "limited", "private") {
}

/**
 * EditOrgOption options for editing an organization
 */
export class EditOrgOption extends S.Class<EditOrgOption>("EditOrgOption")({
  "description": S.optionalWith(S.String, { nullable: true }),
  "email": S.optionalWith(S.String, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "location": S.optionalWith(S.String, { nullable: true }),
  "repo_admin_change_team_access": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * possible values are `public`, `limited` or `private`
   */
  "visibility": S.optionalWith(EditOrgOptionVisibility, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

export class OrgSearchRunJobsParams extends S.Struct({
  "labels": S.optionalWith(S.String, { nullable: true })
}) {
}

export class OrgSearchRunJobs200 extends S.Array(ActionRunJob) {
}

export class OrgListActionsSecretsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Secret represents a secret
 */
export class Secret extends S.Class<Secret>("Secret")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  /**
   * the secret's name
   */
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class OrgListActionsSecrets200 extends S.Array(Secret) {
}

export class GetOrgVariablesListParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * ActionVariable return value of the query API
 */
export class ActionVariable extends S.Class<ActionVariable>("ActionVariable")({
  /**
   * the value of the variable
   */
  "data": S.optionalWith(S.String, { nullable: true }),
  /**
   * the name of the variable
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * the owner to which the variable belongs
   */
  "owner_id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the repository to which the variable belongs
   */
  "repo_id": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class GetOrgVariablesList200 extends S.Array(ActionVariable) {
}

export class OrgListActivityFeedsParams extends S.Struct({
  "date": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class AttachmentType extends S.Literal("attachment", "external") {
}

/**
 * Attachment a generic attachment
 */
export class Attachment extends S.Class<Attachment>("Attachment")({
  "browser_download_url": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "download_count": S.optionalWith(S.Int, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "size": S.optionalWith(S.Int, { nullable: true }),
  "type": S.optionalWith(AttachmentType, { nullable: true }),
  "uuid": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * Comment represents a comment on a commit or issue
 */
export class Comment extends S.Class<Comment>("Comment")({
  "assets": S.optionalWith(S.Array(Attachment), { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "issue_url": S.optionalWith(S.String, { nullable: true }),
  "original_author": S.optionalWith(S.String, { nullable: true }),
  "original_author_id": S.optionalWith(S.Int, { nullable: true }),
  "pull_request_url": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

/**
 * the type of action
 */
export class ActivityOpType extends S.Literal(
  "create_repo",
  "rename_repo",
  "star_repo",
  "watch_repo",
  "commit_repo",
  "create_issue",
  "create_pull_request",
  "transfer_repo",
  "push_tag",
  "comment_issue",
  "merge_pull_request",
  "close_issue",
  "reopen_issue",
  "close_pull_request",
  "reopen_pull_request",
  "delete_tag",
  "delete_branch",
  "mirror_sync_push",
  "mirror_sync_create",
  "mirror_sync_delete",
  "approve_pull_request",
  "reject_pull_request",
  "comment_pull",
  "publish_release",
  "pull_review_dismissed",
  "pull_request_ready_for_review",
  "auto_merge_pull_request"
) {
}

export class Activity extends S.Class<Activity>("Activity")({
  "act_user": S.optionalWith(User, { nullable: true }),
  "act_user_id": S.optionalWith(S.Int, { nullable: true }),
  "comment": S.optionalWith(Comment, { nullable: true }),
  "comment_id": S.optionalWith(S.Int, { nullable: true }),
  "content": S.optionalWith(S.String, { nullable: true }),
  "created": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "is_private": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * the type of action
   */
  "op_type": S.optionalWith(ActivityOpType, { nullable: true }),
  "ref_name": S.optionalWith(S.String, { nullable: true }),
  "repo": S.optionalWith(Repository, { nullable: true }),
  "repo_id": S.optionalWith(S.Int, { nullable: true }),
  "user_id": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListActivityFeeds200 extends S.Array(Activity) {
}

export class OrgListHooksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListHooks200 extends S.Array(Hook) {
}

export class OrgListLabelsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Label a label to an issue or a pr
 */
export class Label extends S.Class<Label>("Label")({
  "color": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "exclusive": S.optionalWith(S.Boolean, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "is_archived": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class OrgListLabels200 extends S.Array(Label) {
}

export class OrgListBlockedUsersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class BlockedUser extends S.Class<BlockedUser>("BlockedUser")({
  "block_id": S.optionalWith(S.Int, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true })
}) {
}

export class OrgListBlockedUsers200 extends S.Array(BlockedUser) {
}

export class OrgListMembersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListMembers200 extends S.Array(User) {
}

export class OrgListPublicMembersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListPublicMembers200 extends S.Array(User) {
}

export class OrgListQuotaArtifactsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedArtifact represents an artifact counting towards a user's quota
 */
export class QuotaUsedArtifact extends S.Class<QuotaUsedArtifact>("QuotaUsedArtifact")({
  /**
   * HTML URL to the action run containing the artifact
   */
  "html_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * Name of the artifact
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Size of the artifact (compressed)
   */
  "size": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedArtifactList represents a list of artifacts counting towards a user's quota
 */
export class QuotaUsedArtifactList extends S.Array(QuotaUsedArtifact) {
}

export class OrgListQuotaAttachmentsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedAttachment represents an attachment counting towards a user's quota
 */
export class QuotaUsedAttachment extends S.Class<QuotaUsedAttachment>("QuotaUsedAttachment")({
  /**
   * API URL for the attachment
   */
  "api_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * Context for the attachment: URLs to the containing object
   */
  "contained_in": S.optionalWith(
    S.Struct({
      /**
       * API URL for the object that contains this attachment
       */
      "api_url": S.optionalWith(S.String, { nullable: true }),
      /**
       * HTML URL for the object that contains this attachment
       */
      "html_url": S.optionalWith(S.String, { nullable: true })
    }),
    { nullable: true }
  ),
  /**
   * Filename of the attachment
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Size of the attachment (in bytes)
   */
  "size": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedAttachmentList represents a list of attachment counting towards a user's quota
 */
export class QuotaUsedAttachmentList extends S.Array(QuotaUsedAttachment) {
}

export class OrgListQuotaPackagesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * QuotaUsedPackage represents a package counting towards a user's quota
 */
export class QuotaUsedPackage extends S.Class<QuotaUsedPackage>("QuotaUsedPackage")({
  /**
   * HTML URL to the package version
   */
  "html_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * Name of the package
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Size of the package version
   */
  "size": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Type of the package
   */
  "type": S.optionalWith(S.String, { nullable: true }),
  /**
   * Version of the package
   */
  "version": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * QuotaUsedPackageList represents a list of packages counting towards a user's quota
 */
export class QuotaUsedPackageList extends S.Array(QuotaUsedPackage) {
}

/**
 * RenameOrgOption options when renaming an organization
 */
export class RenameOrgOption extends S.Class<RenameOrgOption>("RenameOrgOption")({
  /**
   * New username for this org. This name cannot be in use yet by any other user.
   */
  "new_name": S.String
}) {
}

export class OrgListReposParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListRepos200 extends S.Array(Repository) {
}

export class OrgListTeamsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListTeams200 extends S.Array(Team) {
}

export class CreateTeamOptionPermission extends S.Literal("read", "write", "admin") {
}

/**
 * CreateTeamOption options for creating a team
 */
export class CreateTeamOption extends S.Class<CreateTeamOption>("CreateTeamOption")({
  "can_create_org_repo": S.optionalWith(S.Boolean, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "includes_all_repositories": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.String,
  "permission": S.optionalWith(CreateTeamOptionPermission, { nullable: true }),
  "units": S.optionalWith(S.Array(S.String), { nullable: true }),
  "units_map": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true })
}) {
}

export class TeamSearchParams extends S.Struct({
  "q": S.optionalWith(S.String, { nullable: true }),
  "include_desc": S.optionalWith(S.Boolean, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class TeamSearch200 extends S.Struct({
  "data": S.optionalWith(S.Array(Team), { nullable: true }),
  "ok": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class ListPackagesParamsType extends S.Literal(
  "alpine",
  "cargo",
  "chef",
  "composer",
  "conan",
  "conda",
  "container",
  "cran",
  "debian",
  "generic",
  "go",
  "helm",
  "maven",
  "npm",
  "nuget",
  "pub",
  "pypi",
  "rpm",
  "rubygems",
  "swift",
  "vagrant"
) {
}

export class ListPackagesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "type": S.optionalWith(ListPackagesParamsType, { nullable: true }),
  "q": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * Package represents a package
 */
export class Package extends S.Class<Package>("Package")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "creator": S.optionalWith(User, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "owner": S.optionalWith(User, { nullable: true }),
  "repository": S.optionalWith(Repository, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "version": S.optionalWith(S.String, { nullable: true })
}) {
}

export class ListPackages200 extends S.Array(Package) {
}

/**
 * PackageFile represents a package file
 */
export class PackageFile extends S.Class<PackageFile>("PackageFile")({
  "Size": S.optionalWith(S.Int, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "md5": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "sha1": S.optionalWith(S.String, { nullable: true }),
  "sha256": S.optionalWith(S.String, { nullable: true }),
  "sha512": S.optionalWith(S.String, { nullable: true })
}) {
}

export class ListPackageFiles200 extends S.Array(PackageFile) {
}

export class IssueSearchIssuesParamsState extends S.Literal("open", "closed", "all") {
}

export class IssueSearchIssuesParamsType extends S.Literal("issues", "pulls") {
}

export class IssueSearchIssuesParams extends S.Struct({
  "state": S.optionalWith(IssueSearchIssuesParamsState, { nullable: true, default: () => "open" as const }),
  "labels": S.optionalWith(S.String, { nullable: true }),
  "milestones": S.optionalWith(S.String, { nullable: true }),
  "q": S.optionalWith(S.String, { nullable: true }),
  "priority_repo_id": S.optionalWith(S.Int, { nullable: true }),
  "type": S.optionalWith(IssueSearchIssuesParamsType, { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "assigned": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "created": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "mentioned": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "review_requested": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "reviewed": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "owner": S.optionalWith(S.String, { nullable: true }),
  "team": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int.pipe(S.greaterThanOrEqualTo(1)), { nullable: true, default: () => 1 as const }),
  "limit": S.optionalWith(S.Int.pipe(S.greaterThanOrEqualTo(0)), { nullable: true })
}) {
}

/**
 * Milestone milestone is a collection of issues on one repository
 */
export class Milestone extends S.Class<Milestone>("Milestone")({
  "closed_at": S.optionalWith(S.String, { nullable: true }),
  "closed_issues": S.optionalWith(S.Int, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "due_on": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "open_issues": S.optionalWith(S.Int, { nullable: true }),
  "state": S.optionalWith(StateType, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * PullRequestMeta PR info if an issue is a PR
 */
export class PullRequestMeta extends S.Class<PullRequestMeta>("PullRequestMeta")({
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "merged": S.optionalWith(S.Boolean, { nullable: true }),
  "merged_at": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * RepositoryMeta basic repository information
 */
export class RepositoryMeta extends S.Class<RepositoryMeta>("RepositoryMeta")({
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "owner": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * Issue represents an issue in a repository
 */
export class Issue extends S.Class<Issue>("Issue")({
  "assets": S.optionalWith(S.Array(Attachment), { nullable: true }),
  "assignee": S.optionalWith(User, { nullable: true }),
  "assignees": S.optionalWith(S.Array(User), { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "closed_at": S.optionalWith(S.String, { nullable: true }),
  "comments": S.optionalWith(S.Int, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "is_locked": S.optionalWith(S.Boolean, { nullable: true }),
  "labels": S.optionalWith(S.Array(Label), { nullable: true }),
  "milestone": S.optionalWith(Milestone, { nullable: true }),
  "number": S.optionalWith(S.Int, { nullable: true }),
  "original_author": S.optionalWith(S.String, { nullable: true }),
  "original_author_id": S.optionalWith(S.Int, { nullable: true }),
  "pin_order": S.optionalWith(S.Int, { nullable: true }),
  "pull_request": S.optionalWith(PullRequestMeta, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "repository": S.optionalWith(RepositoryMeta, { nullable: true }),
  "state": S.optionalWith(StateType, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class IssueSearchIssues200 extends S.Array(Issue) {
}

export class MigrateRepoOptionsService
  extends S.Literal("git", "github", "gitea", "gitlab", "gogs", "onedev", "gitbucket", "codebase")
{
}

/**
 * MigrateRepoOptions options for migrating repository's
 * this is used to interact with api v1
 */
export class MigrateRepoOptions extends S.Class<MigrateRepoOptions>("MigrateRepoOptions")({
  "auth_password": S.optionalWith(S.String, { nullable: true }),
  "auth_token": S.optionalWith(S.String, { nullable: true }),
  "auth_username": S.optionalWith(S.String, { nullable: true }),
  "clone_addr": S.String,
  "description": S.optionalWith(S.String, { nullable: true }),
  "issues": S.optionalWith(S.Boolean, { nullable: true }),
  "labels": S.optionalWith(S.Boolean, { nullable: true }),
  "lfs": S.optionalWith(S.Boolean, { nullable: true }),
  "lfs_endpoint": S.optionalWith(S.String, { nullable: true }),
  "milestones": S.optionalWith(S.Boolean, { nullable: true }),
  "mirror": S.optionalWith(S.Boolean, { nullable: true }),
  "mirror_interval": S.optionalWith(S.String, { nullable: true }),
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  "pull_requests": S.optionalWith(S.Boolean, { nullable: true }),
  "releases": S.optionalWith(S.Boolean, { nullable: true }),
  "repo_name": S.String,
  /**
   * Name of User or Organisation who will own Repo after migration
   */
  "repo_owner": S.optionalWith(S.String, { nullable: true }),
  "service": S.optionalWith(MigrateRepoOptionsService, { nullable: true }),
  /**
   * deprecated (only for backwards compatibility)
   */
  "uid": S.optionalWith(S.Int, { nullable: true }),
  "wiki": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoSearchParams extends S.Struct({
  "q": S.optionalWith(S.String, { nullable: true }),
  "topic": S.optionalWith(S.Boolean, { nullable: true }),
  "includeDesc": S.optionalWith(S.Boolean, { nullable: true }),
  "uid": S.optionalWith(S.Int, { nullable: true }),
  "priority_owner_id": S.optionalWith(S.Int, { nullable: true }),
  "team_id": S.optionalWith(S.Int, { nullable: true }),
  "starredBy": S.optionalWith(S.Int, { nullable: true }),
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  "is_private": S.optionalWith(S.Boolean, { nullable: true }),
  "template": S.optionalWith(S.Boolean, { nullable: true }),
  "archived": S.optionalWith(S.Boolean, { nullable: true }),
  "mode": S.optionalWith(S.String, { nullable: true }),
  "exclusive": S.optionalWith(S.Boolean, { nullable: true }),
  "sort": S.optionalWith(S.String, { nullable: true }),
  "order": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * SearchResults results of a successful search
 */
export class SearchResults extends S.Class<SearchResults>("SearchResults")({
  "data": S.optionalWith(S.Array(Repository), { nullable: true }),
  "ok": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * EditRepoOption options when editing a repository's properties
 */
export class EditRepoOption extends S.Class<EditRepoOption>("EditRepoOption")({
  /**
   * either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.
   */
  "allow_fast_forward_only_merge": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow mark pr as merged manually, or `false` to prevent it.
   */
  "allow_manual_merge": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.
   */
  "allow_merge_commits": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.
   */
  "allow_rebase": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.
   */
  "allow_rebase_explicit": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow updating pull request branch by rebase, or `false` to prevent it.
   */
  "allow_rebase_update": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.
   */
  "allow_squash_merge": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * set to `true` to archive this repository.
   */
  "archived": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.
   */
  "autodetect_manual_merge": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * set to `true` to allow edits from maintainers by default
   */
  "default_allow_maintainer_edit": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * sets the default branch for this repository.
   */
  "default_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * set to `true` to delete pr branch after merge by default
   */
  "default_delete_branch_after_merge": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only", "manually-merged", or "rebase-update-only".
   */
  "default_merge_style": S.optionalWith(S.String, { nullable: true }),
  /**
   * set to a update style to be used by this repository: "rebase" or "merge"
   */
  "default_update_style": S.optionalWith(S.String, { nullable: true }),
  /**
   * a short description of the repository.
   */
  "description": S.optionalWith(S.String, { nullable: true }),
  /**
   * enable prune - remove obsolete remote-tracking references when mirroring
   */
  "enable_prune": S.optionalWith(S.Boolean, { nullable: true }),
  "external_tracker": S.optionalWith(ExternalTracker, { nullable: true }),
  "external_wiki": S.optionalWith(ExternalWiki, { nullable: true }),
  /**
   * set the globally editable state of the wiki
   */
  "globally_editable_wiki": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable actions unit, or `false` to disable them.
   */
  "has_actions": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable issues for this repository or `false` to disable them.
   */
  "has_issues": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable packages unit, or `false` to disable them.
   */
  "has_packages": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable project unit, or `false` to disable them.
   */
  "has_projects": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to allow pull requests, or `false` to prevent pull request.
   */
  "has_pull_requests": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable releases unit, or `false` to disable them.
   */
  "has_releases": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to enable the wiki for this repository or `false` to disable it.
   */
  "has_wiki": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.
   */
  "ignore_whitespace_conflicts": S.optionalWith(S.Boolean, { nullable: true }),
  "internal_tracker": S.optionalWith(InternalTracker, { nullable: true }),
  /**
   * set to a string like `8h30m0s` to set the mirror interval time
   */
  "mirror_interval": S.optionalWith(S.String, { nullable: true }),
  /**
   * name of the repository
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * either `true` to make the repository private or `false` to make it public.
   * Note: you will get a 422 error if the organization restricts changing repository visibility to organization
   * owners and a non-owner tries to change the value of private.
   */
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * either `true` to make this repository a template or `false` to make it a normal repository
   */
  "template": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * a URL with more information about the repository.
   */
  "website": S.optionalWith(S.String, { nullable: true }),
  /**
   * sets the branch used for this repository's wiki.
   */
  "wiki_branch": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoSearchRunJobsParams extends S.Struct({
  "labels": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoSearchRunJobs200 extends S.Array(ActionRunJob) {
}

export class RepoListActionsSecretsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListActionsSecrets200 extends S.Array(Secret) {
}

export class ListActionTasksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * ActionTask represents a ActionTask
 */
export class ActionTask extends S.Class<ActionTask>("ActionTask")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "display_title": S.optionalWith(S.String, { nullable: true }),
  "event": S.optionalWith(S.String, { nullable: true }),
  "head_branch": S.optionalWith(S.String, { nullable: true }),
  "head_sha": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "run_number": S.optionalWith(S.Int, { nullable: true }),
  "run_started_at": S.optionalWith(S.String, { nullable: true }),
  "status": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "workflow_id": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ActionTaskResponse returns a ActionTask
 */
export class ActionTaskResponse extends S.Class<ActionTaskResponse>("ActionTaskResponse")({
  "total_count": S.optionalWith(S.Int, { nullable: true }),
  "workflow_runs": S.optionalWith(S.Array(ActionTask), { nullable: true })
}) {
}

export class GetRepoVariablesListParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class GetRepoVariablesList200 extends S.Array(ActionVariable) {
}

/**
 * UpdateVariableOption the option when updating variable
 */
export class UpdateVariableOption extends S.Class<UpdateVariableOption>("UpdateVariableOption")({
  /**
   * New name for the variable. If the field is empty, the variable name won't be updated.
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Value of the variable to update
   */
  "value": S.String
}) {
}

/**
 * CreateVariableOption the option when creating variable
 */
export class CreateVariableOption extends S.Class<CreateVariableOption>("CreateVariableOption")({
  /**
   * Value of the variable to create
   */
  "value": S.String
}) {
}

/**
 * DispatchWorkflowOption options when dispatching a workflow
 */
export class DispatchWorkflowOption extends S.Class<DispatchWorkflowOption>("DispatchWorkflowOption")({
  /**
   * Input keys and values configured in the workflow file.
   */
  "inputs": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  /**
   * Git reference for the workflow
   */
  "ref": S.String,
  /**
   * Flag to return the run info
   */
  "return_run_info": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const })
}) {
}

/**
 * DispatchWorkflowRun represents a workflow run
 */
export class DispatchWorkflowRun extends S.Class<DispatchWorkflowRun>("DispatchWorkflowRun")({
  /**
   * the workflow run id
   */
  "id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the jobs name
   */
  "jobs": S.optionalWith(S.Array(S.String), { nullable: true }),
  /**
   * a unique number for each run of a repository
   */
  "run_number": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListActivityFeedsParams extends S.Struct({
  "date": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListActivityFeeds200 extends S.Array(Activity) {
}

export class RepoGetAssignees200 extends S.Array(User) {
}

/**
 * UpdateRepoAvatarUserOption options when updating the repo avatar
 */
export class UpdateRepoAvatarOption extends S.Class<UpdateRepoAvatarOption>("UpdateRepoAvatarOption")({
  /**
   * image must be base64 encoded
   */
  "image": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * BranchProtection represents a branch protection for a repository
 */
export class BranchProtection extends S.Class<BranchProtection>("BranchProtection")({
  "apply_to_admins": S.optionalWith(S.Boolean, { nullable: true }),
  "approvals_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "approvals_whitelist_username": S.optionalWith(S.Array(S.String), { nullable: true }),
  "block_on_official_review_requests": S.optionalWith(S.Boolean, { nullable: true }),
  "block_on_outdated_branch": S.optionalWith(S.Boolean, { nullable: true }),
  "block_on_rejected_reviews": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Deprecated: true
   */
  "branch_name": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "dismiss_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_approvals_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_merge_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_push": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_push_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_status_check": S.optionalWith(S.Boolean, { nullable: true }),
  "ignore_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
  "merge_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "merge_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
  "protected_file_patterns": S.optionalWith(S.String, { nullable: true }),
  "push_whitelist_deploy_keys": S.optionalWith(S.Boolean, { nullable: true }),
  "push_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "push_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
  "require_signed_commits": S.optionalWith(S.Boolean, { nullable: true }),
  "required_approvals": S.optionalWith(S.Int, { nullable: true }),
  "rule_name": S.optionalWith(S.String, { nullable: true }),
  "status_check_contexts": S.optionalWith(S.Array(S.String), { nullable: true }),
  "unprotected_file_patterns": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListBranchProtection200 extends S.Array(BranchProtection) {
}

/**
 * CreateBranchProtectionOption options for creating a branch protection
 */
export class CreateBranchProtectionOption
  extends S.Class<CreateBranchProtectionOption>("CreateBranchProtectionOption")({
    "apply_to_admins": S.optionalWith(S.Boolean, { nullable: true }),
    "approvals_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
    "approvals_whitelist_username": S.optionalWith(S.Array(S.String), { nullable: true }),
    "block_on_official_review_requests": S.optionalWith(S.Boolean, { nullable: true }),
    "block_on_outdated_branch": S.optionalWith(S.Boolean, { nullable: true }),
    "block_on_rejected_reviews": S.optionalWith(S.Boolean, { nullable: true }),
    /**
     * Deprecated: true
     */
    "branch_name": S.optionalWith(S.String, { nullable: true }),
    "dismiss_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
    "enable_approvals_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
    "enable_merge_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
    "enable_push": S.optionalWith(S.Boolean, { nullable: true }),
    "enable_push_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
    "enable_status_check": S.optionalWith(S.Boolean, { nullable: true }),
    "ignore_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
    "merge_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
    "merge_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
    "protected_file_patterns": S.optionalWith(S.String, { nullable: true }),
    "push_whitelist_deploy_keys": S.optionalWith(S.Boolean, { nullable: true }),
    "push_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
    "push_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
    "require_signed_commits": S.optionalWith(S.Boolean, { nullable: true }),
    "required_approvals": S.optionalWith(S.Int, { nullable: true }),
    "rule_name": S.optionalWith(S.String, { nullable: true }),
    "status_check_contexts": S.optionalWith(S.Array(S.String), { nullable: true }),
    "unprotected_file_patterns": S.optionalWith(S.String, { nullable: true })
  })
{
}

export class APIRepoArchivedError extends S.Class<APIRepoArchivedError>("APIRepoArchivedError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * EditBranchProtectionOption options for editing a branch protection
 */
export class EditBranchProtectionOption extends S.Class<EditBranchProtectionOption>("EditBranchProtectionOption")({
  "apply_to_admins": S.optionalWith(S.Boolean, { nullable: true }),
  "approvals_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "approvals_whitelist_username": S.optionalWith(S.Array(S.String), { nullable: true }),
  "block_on_official_review_requests": S.optionalWith(S.Boolean, { nullable: true }),
  "block_on_outdated_branch": S.optionalWith(S.Boolean, { nullable: true }),
  "block_on_rejected_reviews": S.optionalWith(S.Boolean, { nullable: true }),
  "dismiss_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_approvals_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_merge_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_push": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_push_whitelist": S.optionalWith(S.Boolean, { nullable: true }),
  "enable_status_check": S.optionalWith(S.Boolean, { nullable: true }),
  "ignore_stale_approvals": S.optionalWith(S.Boolean, { nullable: true }),
  "merge_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "merge_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
  "protected_file_patterns": S.optionalWith(S.String, { nullable: true }),
  "push_whitelist_deploy_keys": S.optionalWith(S.Boolean, { nullable: true }),
  "push_whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "push_whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true }),
  "require_signed_commits": S.optionalWith(S.Boolean, { nullable: true }),
  "required_approvals": S.optionalWith(S.Int, { nullable: true }),
  "status_check_contexts": S.optionalWith(S.Array(S.String), { nullable: true }),
  "unprotected_file_patterns": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListBranchesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * PayloadUser represents the author or committer of a commit
 */
export class PayloadUser extends S.Class<PayloadUser>("PayloadUser")({
  "email": S.optionalWith(S.String, { nullable: true }),
  /**
   * Full name of the commit author
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  "username": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * PayloadCommitVerification represents the GPG verification of a commit
 */
export class PayloadCommitVerification extends S.Class<PayloadCommitVerification>("PayloadCommitVerification")({
  "payload": S.optionalWith(S.String, { nullable: true }),
  "reason": S.optionalWith(S.String, { nullable: true }),
  "signature": S.optionalWith(S.String, { nullable: true }),
  "signer": S.optionalWith(PayloadUser, { nullable: true }),
  "verified": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * PayloadCommit represents a commit
 */
export class PayloadCommit extends S.Class<PayloadCommit>("PayloadCommit")({
  "added": S.optionalWith(S.Array(S.String), { nullable: true }),
  "author": S.optionalWith(PayloadUser, { nullable: true }),
  "committer": S.optionalWith(PayloadUser, { nullable: true }),
  /**
   * sha1 hash of the commit
   */
  "id": S.optionalWith(S.String, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "modified": S.optionalWith(S.Array(S.String), { nullable: true }),
  "removed": S.optionalWith(S.Array(S.String), { nullable: true }),
  "timestamp": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

/**
 * Branch represents a repository branch
 */
export class Branch extends S.Class<Branch>("Branch")({
  "commit": S.optionalWith(PayloadCommit, { nullable: true }),
  "effective_branch_protection_name": S.optionalWith(S.String, { nullable: true }),
  "enable_status_check": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "protected": S.optionalWith(S.Boolean, { nullable: true }),
  "required_approvals": S.optionalWith(S.Int, { nullable: true }),
  "status_check_contexts": S.optionalWith(S.Array(S.String), { nullable: true }),
  "user_can_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "user_can_push": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoListBranches200 extends S.Array(Branch) {
}

/**
 * CreateBranchRepoOption options when creating a branch in a repository
 */
export class CreateBranchRepoOption extends S.Class<CreateBranchRepoOption>("CreateBranchRepoOption")({
  /**
   * Name of the branch to create
   */
  "new_branch_name": S.String,
  /**
   * Deprecated: true
   * Name of the old branch to create from
   */
  "old_branch_name": S.optionalWith(S.String, { nullable: true }),
  /**
   * Name of the old branch/tag/commit to create from
   */
  "old_ref_name": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * UpdateBranchRepoOption options when updating a branch in a repository
 */
export class UpdateBranchRepoOption extends S.Class<UpdateBranchRepoOption>("UpdateBranchRepoOption")({
  /**
   * New branch name
   */
  "name": S.String
}) {
}

export class RepoListCollaboratorsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListCollaborators200 extends S.Array(User) {
}

export class AddCollaboratorOptionPermission extends S.Literal("read", "write", "admin") {
}

/**
 * AddCollaboratorOption options when adding a user as a collaborator of a repository
 */
export class AddCollaboratorOption extends S.Class<AddCollaboratorOption>("AddCollaboratorOption")({
  "permission": S.optionalWith(AddCollaboratorOptionPermission, { nullable: true })
}) {
}

/**
 * RepoCollaboratorPermission to get repository permission for a collaborator
 */
export class RepoCollaboratorPermission extends S.Class<RepoCollaboratorPermission>("RepoCollaboratorPermission")({
  "permission": S.optionalWith(S.String, { nullable: true }),
  "role_name": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class RepoGetAllCommitsParams extends S.Struct({
  "sha": S.optionalWith(S.String, { nullable: true }),
  "path": S.optionalWith(S.String, { nullable: true }),
  "stat": S.optionalWith(S.Boolean, { nullable: true }),
  "verification": S.optionalWith(S.Boolean, { nullable: true }),
  "files": S.optionalWith(S.Boolean, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "not": S.optionalWith(S.String, { nullable: true })
}) {
}

export class CommitUser extends S.Class<CommitUser>("CommitUser")({
  "date": S.optionalWith(S.String, { nullable: true }),
  "email": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class CommitMeta extends S.Class<CommitMeta>("CommitMeta")({
  "created": S.optionalWith(S.String, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoCommit extends S.Class<RepoCommit>("RepoCommit")({
  "author": S.optionalWith(CommitUser, { nullable: true }),
  "committer": S.optionalWith(CommitUser, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "tree": S.optionalWith(CommitMeta, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

/**
 * CommitAffectedFiles store information about files affected by the commit
 */
export class CommitAffectedFiles extends S.Class<CommitAffectedFiles>("CommitAffectedFiles")({
  "filename": S.optionalWith(S.String, { nullable: true }),
  "status": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * CommitStats is statistics for a RepoCommit
 */
export class CommitStats extends S.Class<CommitStats>("CommitStats")({
  "additions": S.optionalWith(S.Int, { nullable: true }),
  "deletions": S.optionalWith(S.Int, { nullable: true }),
  "total": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class Commit extends S.Class<Commit>("Commit")({
  "author": S.optionalWith(User, { nullable: true }),
  "commit": S.optionalWith(RepoCommit, { nullable: true }),
  "committer": S.optionalWith(User, { nullable: true }),
  "created": S.optionalWith(S.String, { nullable: true }),
  "files": S.optionalWith(S.Array(CommitAffectedFiles), { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "parents": S.optionalWith(S.Array(CommitMeta), { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "stats": S.optionalWith(CommitStats, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetAllCommits200 extends S.Array(Commit) {
}

export class RepoGetCombinedStatusByRefParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * CommitStatusState holds the state of a CommitStatus
 * It can be "pending", "success", "error" and "failure"
 */
export class CommitStatusState extends S.String {
}

/**
 * CommitStatus holds a single status of a single Commit
 */
export class CommitStatus extends S.Class<CommitStatus>("CommitStatus")({
  "context": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "creator": S.optionalWith(User, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "status": S.optionalWith(CommitStatusState, { nullable: true }),
  "target_url": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * CombinedStatus holds the combined state of several statuses for a single commit
 */
export class CombinedStatus extends S.Class<CombinedStatus>("CombinedStatus")({
  "commit_url": S.optionalWith(S.String, { nullable: true }),
  "repository": S.optionalWith(Repository, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(CommitStatusState, { nullable: true }),
  "statuses": S.optionalWith(S.Array(CommitStatus), { nullable: true }),
  "total_count": S.optionalWith(S.Int, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListStatusesByRefParamsSort
  extends S.Literal("oldest", "recentupdate", "leastupdate", "leastindex", "highestindex")
{
}

export class RepoListStatusesByRefParamsState extends S.Literal("pending", "success", "error", "failure", "warning") {
}

export class RepoListStatusesByRefParams extends S.Struct({
  "sort": S.optionalWith(RepoListStatusesByRefParamsSort, { nullable: true }),
  "state": S.optionalWith(RepoListStatusesByRefParamsState, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListStatusesByRef200 extends S.Array(CommitStatus) {
}

/**
 * PRBranchInfo information about a branch
 */
export class PRBranchInfo extends S.Class<PRBranchInfo>("PRBranchInfo")({
  "label": S.optionalWith(S.String, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "repo": S.optionalWith(Repository, { nullable: true }),
  "repo_id": S.optionalWith(S.Int, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * PullRequest represents a pull request
 */
export class PullRequest extends S.Class<PullRequest>("PullRequest")({
  "additions": S.optionalWith(S.Int, { nullable: true }),
  "allow_maintainer_edit": S.optionalWith(S.Boolean, { nullable: true }),
  "assignee": S.optionalWith(User, { nullable: true }),
  "assignees": S.optionalWith(S.Array(User), { nullable: true }),
  "base": S.optionalWith(PRBranchInfo, { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "changed_files": S.optionalWith(S.Int, { nullable: true }),
  "closed_at": S.optionalWith(S.String, { nullable: true }),
  "comments": S.optionalWith(S.Int, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "deletions": S.optionalWith(S.Int, { nullable: true }),
  "diff_url": S.optionalWith(S.String, { nullable: true }),
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  "flow": S.optionalWith(S.Int, { nullable: true }),
  "head": S.optionalWith(PRBranchInfo, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "is_locked": S.optionalWith(S.Boolean, { nullable: true }),
  "labels": S.optionalWith(S.Array(Label), { nullable: true }),
  "merge_base": S.optionalWith(S.String, { nullable: true }),
  "merge_commit_sha": S.optionalWith(S.String, { nullable: true }),
  "mergeable": S.optionalWith(S.Boolean, { nullable: true }),
  "merged": S.optionalWith(S.Boolean, { nullable: true }),
  "merged_at": S.optionalWith(S.String, { nullable: true }),
  "merged_by": S.optionalWith(User, { nullable: true }),
  "milestone": S.optionalWith(Milestone, { nullable: true }),
  "number": S.optionalWith(S.Int, { nullable: true }),
  "patch_url": S.optionalWith(S.String, { nullable: true }),
  "pin_order": S.optionalWith(S.Int, { nullable: true }),
  "requested_reviewers": S.optionalWith(S.Array(User), { nullable: true }),
  "requested_reviewers_teams": S.optionalWith(S.Array(Team), { nullable: true }),
  /**
   * number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)
   */
  "review_comments": S.optionalWith(S.Int, { nullable: true }),
  "state": S.optionalWith(StateType, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class Compare extends S.Class<Compare>("Compare")({
  "commits": S.optionalWith(S.Array(Commit), { nullable: true }),
  "files": S.optionalWith(S.Array(CommitAffectedFiles), { nullable: true }),
  "total_commits": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoGetContentsListParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * FileLinksResponse contains the links for a repo's file
 */
export class FileLinksResponse extends S.Class<FileLinksResponse>("FileLinksResponse")({
  "git": S.optionalWith(S.String, { nullable: true }),
  "html": S.optionalWith(S.String, { nullable: true }),
  "self": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content
 */
export class ContentsResponse extends S.Class<ContentsResponse>("ContentsResponse")({
  "_links": S.optionalWith(FileLinksResponse, { nullable: true }),
  /**
   * `content` is populated when `type` is `file`, otherwise null
   */
  "content": S.optionalWith(S.String, { nullable: true }),
  "download_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * `encoding` is populated when `type` is `file`, otherwise null
   */
  "encoding": S.optionalWith(S.String, { nullable: true }),
  "git_url": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "last_commit_sha": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "path": S.optionalWith(S.String, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "size": S.optionalWith(S.Int, { nullable: true }),
  /**
   * `submodule_git_url` is populated when `type` is `submodule`, otherwise null
   */
  "submodule_git_url": S.optionalWith(S.String, { nullable: true }),
  /**
   * `target` is populated when `type` is `symlink`, otherwise null
   */
  "target": S.optionalWith(S.String, { nullable: true }),
  /**
   * `type` will be `file`, `dir`, `symlink`, or `submodule`
   */
  "type": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetContentsList200 extends S.Array(ContentsResponse) {
}

/**
 * Identity for a person's identity like an author or committer
 */
export class Identity extends S.Class<Identity>("Identity")({
  "email": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE
 */
export class CommitDateOptions extends S.Class<CommitDateOptions>("CommitDateOptions")({
  "author": S.optionalWith(S.String, { nullable: true }),
  "committer": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * indicates what to do with the file
 */
export class ChangeFileOperationOperation extends S.Literal("create", "update", "delete") {
}

/**
 * ChangeFileOperation for creating, updating or deleting a file
 */
export class ChangeFileOperation extends S.Class<ChangeFileOperation>("ChangeFileOperation")({
  /**
   * new or updated file content, must be base64 encoded
   */
  "content": S.optionalWith(S.String, { nullable: true }),
  /**
   * old path of the file to move
   */
  "from_path": S.optionalWith(S.String, { nullable: true }),
  /**
   * indicates what to do with the file
   */
  "operation": ChangeFileOperationOperation,
  /**
   * path to the existing or new file
   */
  "path": S.String,
  /**
   * sha is the SHA for the file that already exists, required for update or delete
   */
  "sha": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * ChangeFilesOptions options for creating, updating or deleting multiple files
 * Note: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)
 */
export class ChangeFilesOptions extends S.Class<ChangeFilesOptions>("ChangeFilesOptions")({
  "author": S.optionalWith(Identity, { nullable: true }),
  /**
   * branch (optional) to base this file from. if not given, the default branch is used
   */
  "branch": S.optionalWith(S.String, { nullable: true }),
  "committer": S.optionalWith(Identity, { nullable: true }),
  "dates": S.optionalWith(CommitDateOptions, { nullable: true }),
  /**
   * list of file operations
   */
  "files": S.Array(ChangeFileOperation),
  /**
   * message (optional) for the commit of this file. if not supplied, a default message will be used
   */
  "message": S.optionalWith(S.String, { nullable: true }),
  /**
   * new_branch (optional) will make a new branch from `branch` before creating the file
   */
  "new_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * Add a Signed-off-by trailer by the committer at the end of the commit log message.
   */
  "signoff": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class FileCommitResponse extends S.Class<FileCommitResponse>("FileCommitResponse")({
  "author": S.optionalWith(CommitUser, { nullable: true }),
  "committer": S.optionalWith(CommitUser, { nullable: true }),
  "created": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "parents": S.optionalWith(S.Array(CommitMeta), { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "tree": S.optionalWith(CommitMeta, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * FilesResponse contains information about multiple files from a repo
 */
export class FilesResponse extends S.Class<FilesResponse>("FilesResponse")({
  "commit": S.optionalWith(FileCommitResponse, { nullable: true }),
  "files": S.optionalWith(S.Array(ContentsResponse), { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

export class RepoGetContentsParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * FileResponse contains information about a repo's file
 */
export class FileResponse extends S.Class<FileResponse>("FileResponse")({
  "commit": S.optionalWith(FileCommitResponse, { nullable: true }),
  "content": S.optionalWith(ContentsResponse, { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

/**
 * CreateFileOptions options for creating files
 * Note: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)
 */
export class CreateFileOptions extends S.Class<CreateFileOptions>("CreateFileOptions")({
  "author": S.optionalWith(Identity, { nullable: true }),
  /**
   * branch (optional) to base this file from. if not given, the default branch is used
   */
  "branch": S.optionalWith(S.String, { nullable: true }),
  "committer": S.optionalWith(Identity, { nullable: true }),
  /**
   * content must be base64 encoded
   */
  "content": S.String,
  "dates": S.optionalWith(CommitDateOptions, { nullable: true }),
  /**
   * message (optional) for the commit of this file. if not supplied, a default message will be used
   */
  "message": S.optionalWith(S.String, { nullable: true }),
  /**
   * new_branch (optional) will make a new branch from `branch` before creating the file
   */
  "new_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * Add a Signed-off-by trailer by the committer at the end of the commit log message.
   */
  "signoff": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * DeleteFileOptions options for deleting files (used for other File structs below)
 * Note: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)
 */
export class DeleteFileOptions extends S.Class<DeleteFileOptions>("DeleteFileOptions")({
  "author": S.optionalWith(Identity, { nullable: true }),
  /**
   * branch (optional) to base this file from. if not given, the default branch is used
   */
  "branch": S.optionalWith(S.String, { nullable: true }),
  "committer": S.optionalWith(Identity, { nullable: true }),
  "dates": S.optionalWith(CommitDateOptions, { nullable: true }),
  /**
   * message (optional) for the commit of this file. if not supplied, a default message will be used
   */
  "message": S.optionalWith(S.String, { nullable: true }),
  /**
   * new_branch (optional) will make a new branch from `branch` before creating the file
   */
  "new_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * sha is the SHA for the file that already exists
   */
  "sha": S.String,
  /**
   * Add a Signed-off-by trailer by the committer at the end of the commit log message.
   */
  "signoff": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * FileDeleteResponse contains information about a repo's file that was deleted
 */
export class FileDeleteResponse extends S.Class<FileDeleteResponse>("FileDeleteResponse")({
  "commit": S.optionalWith(FileCommitResponse, { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

export class RepoGetEditorConfigParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListFlags200 extends S.Array(S.String) {
}

/**
 * ReplaceFlagsOption options when replacing the flags of a repository
 */
export class ReplaceFlagsOption extends S.Class<ReplaceFlagsOption>("ReplaceFlagsOption")({
  "flags": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class ListForksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class ListForks200 extends S.Array(Repository) {
}

/**
 * CreateForkOption options for creating a fork
 */
export class CreateForkOption extends S.Class<CreateForkOption>("CreateForkOption")({
  /**
   * name of the forked repository
   */
  "name": S.optionalWith(S.String, { nullable: true }),
  /**
   * organization name, if forking into an organization
   */
  "organization": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * GitBlobResponse represents a git blob
 */
export class GitBlobResponse extends S.Class<GitBlobResponse>("GitBlobResponse")({
  "content": S.optionalWith(S.String, { nullable: true }),
  "encoding": S.optionalWith(S.String, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "size": S.optionalWith(S.Int, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetSingleCommitParams extends S.Struct({
  "stat": S.optionalWith(S.Boolean, { nullable: true }),
  "verification": S.optionalWith(S.Boolean, { nullable: true }),
  "files": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoDownloadCommitDiffOrPatch200 extends S.String {
}

export class RepoGetNoteParams extends S.Struct({
  "verification": S.optionalWith(S.Boolean, { nullable: true }),
  "files": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * Note contains information related to a git note
 */
export class Note extends S.Class<Note>("Note")({
  "commit": S.optionalWith(Commit, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true })
}) {
}

export class NoteOptions extends S.Class<NoteOptions>("NoteOptions")({
  "message": S.optionalWith(S.String, { nullable: true })
}) {
}

export class GitObject extends S.Class<GitObject>("GitObject")({
  "sha": S.optionalWith(S.String, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class Reference extends S.Class<Reference>("Reference")({
  "object": S.optionalWith(GitObject, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListAllGitRefs200 extends S.Array(Reference) {
}

export class RepoListGitRefs200 extends S.Array(Reference) {
}

/**
 * TagArchiveDownloadCount counts how many times a archive was downloaded
 */
export class TagArchiveDownloadCount extends S.Class<TagArchiveDownloadCount>("TagArchiveDownloadCount")({
  "tar_gz": S.optionalWith(S.Int, { nullable: true }),
  "zip": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * AnnotatedTagObject contains meta information of the tag object
 */
export class AnnotatedTagObject extends S.Class<AnnotatedTagObject>("AnnotatedTagObject")({
  "sha": S.optionalWith(S.String, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * AnnotatedTag represents an annotated tag
 */
export class AnnotatedTag extends S.Class<AnnotatedTag>("AnnotatedTag")({
  "archive_download_count": S.optionalWith(TagArchiveDownloadCount, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "object": S.optionalWith(AnnotatedTagObject, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "tag": S.optionalWith(S.String, { nullable: true }),
  "tagger": S.optionalWith(CommitUser, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "verification": S.optionalWith(PayloadCommitVerification, { nullable: true })
}) {
}

export class GetTreeParams extends S.Struct({
  "recursive": S.optionalWith(S.Boolean, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "per_page": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * GitEntry represents a git tree
 */
export class GitEntry extends S.Class<GitEntry>("GitEntry")({
  "mode": S.optionalWith(S.String, { nullable: true }),
  "path": S.optionalWith(S.String, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "size": S.optionalWith(S.Int, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * GitTreeResponse returns a git tree
 */
export class GitTreeResponse extends S.Class<GitTreeResponse>("GitTreeResponse")({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true }),
  "total_count": S.optionalWith(S.Int, { nullable: true }),
  "tree": S.optionalWith(S.Array(GitEntry), { nullable: true }),
  "truncated": S.optionalWith(S.Boolean, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListHooksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListHooks200 extends S.Array(Hook) {
}

/**
 * CreateHookOptionConfig has all config options in it
 * required are "content_type" and "url" Required
 */
export class CreateHookOptionConfig extends S.Record({ key: S.String, value: S.Unknown }) {
}

export class CreateHookOptionType extends S.Literal(
  "forgejo",
  "dingtalk",
  "discord",
  "gitea",
  "gogs",
  "msteams",
  "slack",
  "telegram",
  "feishu",
  "wechatwork",
  "packagist"
) {
}

/**
 * CreateHookOption options when create a hook
 */
export class CreateHookOption extends S.Class<CreateHookOption>("CreateHookOption")({
  "active": S.optionalWith(S.Boolean, { nullable: true, default: () => false as const }),
  "authorization_header": S.optionalWith(S.String, { nullable: true }),
  "branch_filter": S.optionalWith(S.String, { nullable: true }),
  "config": CreateHookOptionConfig,
  "events": S.optionalWith(S.Array(S.String), { nullable: true }),
  "type": CreateHookOptionType
}) {
}

/**
 * GitHook represents a Git repository hook
 */
export class GitHook extends S.Class<GitHook>("GitHook")({
  "content": S.optionalWith(S.String, { nullable: true }),
  "is_active": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListGitHooks200 extends S.Array(GitHook) {
}

/**
 * EditGitHookOption options when modifying one Git hook
 */
export class EditGitHookOption extends S.Class<EditGitHookOption>("EditGitHookOption")({
  "content": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * EditHookOption options when modify one hook
 */
export class EditHookOption extends S.Class<EditHookOption>("EditHookOption")({
  "active": S.optionalWith(S.Boolean, { nullable: true }),
  "authorization_header": S.optionalWith(S.String, { nullable: true }),
  "branch_filter": S.optionalWith(S.String, { nullable: true }),
  "config": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  "events": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class RepoTestHookParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueConfigContactLink extends S.Class<IssueConfigContactLink>("IssueConfigContactLink")({
  "about": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueConfig extends S.Class<IssueConfig>("IssueConfig")({
  "blank_issues_enabled": S.optionalWith(S.Boolean, { nullable: true }),
  "contact_links": S.optionalWith(S.Array(IssueConfigContactLink), { nullable: true })
}) {
}

export class IssueConfigValidation extends S.Class<IssueConfigValidation>("IssueConfigValidation")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "valid": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class IssueFormFieldType extends S.String {
}

/**
 * IssueFormFieldVisible defines issue form field visible
 */
export class IssueFormFieldVisible extends S.String {
}

/**
 * IssueFormField represents a form field
 */
export class IssueFormField extends S.Class<IssueFormField>("IssueFormField")({
  "attributes": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  "id": S.optionalWith(S.String, { nullable: true }),
  "type": S.optionalWith(IssueFormFieldType, { nullable: true }),
  "validations": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true }),
  "visible": S.optionalWith(S.Array(IssueFormFieldVisible), { nullable: true })
}) {
}

export class IssueTemplateLabels extends S.Array(S.String) {
}

/**
 * IssueTemplate represents an issue template for a repository
 */
export class IssueTemplate extends S.Class<IssueTemplate>("IssueTemplate")({
  "about": S.optionalWith(S.String, { nullable: true }),
  "body": S.optionalWith(S.Array(IssueFormField), { nullable: true }),
  "content": S.optionalWith(S.String, { nullable: true }),
  "file_name": S.optionalWith(S.String, { nullable: true }),
  "labels": S.optionalWith(IssueTemplateLabels, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetIssueTemplates200 extends S.Array(IssueTemplate) {
}

export class IssueListIssuesParamsState extends S.Literal("closed", "open", "all") {
}

export class IssueListIssuesParamsType extends S.Literal("issues", "pulls") {
}

export class IssueListIssuesParamsSort extends S.Literal(
  "relevance",
  "latest",
  "oldest",
  "recentupdate",
  "leastupdate",
  "mostcomment",
  "leastcomment",
  "nearduedate",
  "farduedate"
) {
}

export class IssueListIssuesParams extends S.Struct({
  "state": S.optionalWith(IssueListIssuesParamsState, { nullable: true }),
  "labels": S.optionalWith(S.String, { nullable: true }),
  "q": S.optionalWith(S.String, { nullable: true }),
  "type": S.optionalWith(IssueListIssuesParamsType, { nullable: true }),
  "milestones": S.optionalWith(S.String, { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "created_by": S.optionalWith(S.String, { nullable: true }),
  "assigned_by": S.optionalWith(S.String, { nullable: true }),
  "mentioned_by": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "sort": S.optionalWith(IssueListIssuesParamsSort, { nullable: true, default: () => "latest" as const })
}) {
}

export class IssueListIssues200 extends S.Array(Issue) {
}

/**
 * CreateIssueOption options to create one issue
 */
export class CreateIssueOption extends S.Class<CreateIssueOption>("CreateIssueOption")({
  /**
   * deprecated
   */
  "assignee": S.optionalWith(S.String, { nullable: true }),
  "assignees": S.optionalWith(S.Array(S.String), { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "closed": S.optionalWith(S.Boolean, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  /**
   * list of label ids
   */
  "labels": S.optionalWith(S.Array(S.Int), { nullable: true }),
  /**
   * milestone id
   */
  "milestone": S.optionalWith(S.Int, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "title": S.String
}) {
}

export class IssueGetRepoCommentsParams extends S.Struct({
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueGetRepoComments200 extends S.Array(Comment) {
}

export class APIInternalServerError extends S.Class<APIInternalServerError>("APIInternalServerError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueListIssueCommentAttachments200 extends S.Array(Attachment) {
}

export class IssueCreateIssueCommentAttachmentParams extends S.Struct({
  "name": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * Reaction contain one reaction
 */
export class Reaction extends S.Class<Reaction>("Reaction")({
  "content": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class IssueGetCommentReactions200 extends S.Array(Reaction) {
}

export class RepoListPinnedIssues200 extends S.Array(Issue) {
}

/**
 * EditIssueOption options for editing an issue
 */
export class EditIssueOption extends S.Class<EditIssueOption>("EditIssueOption")({
  /**
   * deprecated
   */
  "assignee": S.optionalWith(S.String, { nullable: true }),
  "assignees": S.optionalWith(S.Array(S.String), { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  "milestone": S.optionalWith(S.Int, { nullable: true }),
  "ref": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "unset_due_date": S.optionalWith(S.Boolean, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueListIssueAttachments200 extends S.Array(Attachment) {
}

export class IssueCreateIssueAttachmentParams extends S.Struct({
  "name": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueListBlocksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueListBlocks200 extends S.Array(Issue) {
}

export class IssueGetCommentsParams extends S.Struct({
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueGetComments200 extends S.Array(Comment) {
}

/**
 * CreateIssueCommentOption options for creating a comment on an issue
 */
export class CreateIssueCommentOption extends S.Class<CreateIssueCommentOption>("CreateIssueCommentOption")({
  "body": S.String,
  "updated_at": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * EditDeadlineOption options for creating a deadline
 */
export class EditDeadlineOption extends S.Class<EditDeadlineOption>("EditDeadlineOption")({
  "due_date": S.String
}) {
}

/**
 * IssueDeadline represents an issue deadline
 */
export class IssueDeadline extends S.Class<IssueDeadline>("IssueDeadline")({
  "due_date": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueListIssueDependenciesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueListIssueDependencies200 extends S.Array(Issue) {
}

export class IssueGetLabels200 extends S.Array(Label) {
}

export class IssueReplaceLabels200 extends S.Array(Label) {
}

export class IssueAddLabel200 extends S.Array(Label) {
}

export class IssueGetIssueReactionsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueGetIssueReactions200 extends S.Array(Reaction) {
}

export class IssueSubscriptionsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueSubscriptions200 extends S.Array(User) {
}

/**
 * WatchInfo represents an API watch status of one repository
 */
export class WatchInfo extends S.Class<WatchInfo>("WatchInfo")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "ignored": S.optionalWith(S.Boolean, { nullable: true }),
  "repository_url": S.optionalWith(S.String, { nullable: true }),
  "subscribed": S.optionalWith(S.Boolean, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueGetCommentsAndTimelineParams extends S.Struct({
  "since": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * TrackedTime worked time for an issue / pr
 */
export class TrackedTime extends S.Class<TrackedTime>("TrackedTime")({
  "created": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "issue": S.optionalWith(Issue, { nullable: true }),
  /**
   * deprecated (only for backwards compatibility)
   */
  "issue_id": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Time in seconds
   */
  "time": S.optionalWith(S.Int, { nullable: true }),
  /**
   * deprecated (only for backwards compatibility)
   */
  "user_id": S.optionalWith(S.Int, { nullable: true }),
  "user_name": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * TimelineComment represents a timeline comment (comment of any type) on a commit or issue
 */
export class TimelineComment extends S.Class<TimelineComment>("TimelineComment")({
  "assignee": S.optionalWith(User, { nullable: true }),
  "assignee_team": S.optionalWith(Team, { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "dependent_issue": S.optionalWith(Issue, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "issue_url": S.optionalWith(S.String, { nullable: true }),
  "label": S.optionalWith(Label, { nullable: true }),
  "milestone": S.optionalWith(Milestone, { nullable: true }),
  "new_ref": S.optionalWith(S.String, { nullable: true }),
  "new_title": S.optionalWith(S.String, { nullable: true }),
  "old_milestone": S.optionalWith(Milestone, { nullable: true }),
  "old_project_id": S.optionalWith(S.Int, { nullable: true }),
  "old_ref": S.optionalWith(S.String, { nullable: true }),
  "old_title": S.optionalWith(S.String, { nullable: true }),
  "project_id": S.optionalWith(S.Int, { nullable: true }),
  "pull_request_url": S.optionalWith(S.String, { nullable: true }),
  "ref_action": S.optionalWith(S.String, { nullable: true }),
  "ref_comment": S.optionalWith(Comment, { nullable: true }),
  /**
   * commit SHA where issue/PR was referenced
   */
  "ref_commit_sha": S.optionalWith(S.String, { nullable: true }),
  "ref_issue": S.optionalWith(Issue, { nullable: true }),
  /**
   * whether the assignees were removed or added
   */
  "removed_assignee": S.optionalWith(S.Boolean, { nullable: true }),
  "resolve_doer": S.optionalWith(User, { nullable: true }),
  "review_id": S.optionalWith(S.Int, { nullable: true }),
  "tracked_time": S.optionalWith(TrackedTime, { nullable: true }),
  "type": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class IssueGetCommentsAndTimeline200 extends S.Array(TimelineComment) {
}

export class IssueTrackedTimesParams extends S.Struct({
  "user": S.optionalWith(S.String, { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueTrackedTimes200 extends S.Array(TrackedTime) {
}

/**
 * AddTimeOption options for adding time to an issue
 */
export class AddTimeOption extends S.Class<AddTimeOption>("AddTimeOption")({
  "created": S.optionalWith(S.String, { nullable: true }),
  /**
   * time in seconds
   */
  "time": S.Int,
  /**
   * User who spent the time (optional)
   */
  "user_name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListKeysParams extends S.Struct({
  "key_id": S.optionalWith(S.Int, { nullable: true }),
  "fingerprint": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * DeployKey a deploy key
 */
export class DeployKey extends S.Class<DeployKey>("DeployKey")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "fingerprint": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "key": S.optionalWith(S.String, { nullable: true }),
  "key_id": S.optionalWith(S.Int, { nullable: true }),
  "read_only": S.optionalWith(S.Boolean, { nullable: true }),
  "repository": S.optionalWith(Repository, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListKeys200 extends S.Array(DeployKey) {
}

export class IssueListLabelsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueListLabels200 extends S.Array(Label) {
}

export class RepoGetLanguages200 extends S.Record({ key: S.String, value: S.Unknown }) {
}

export class RepoGetRawFileOrLFSParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

export class IssueGetMilestonesListParams extends S.Struct({
  "state": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class IssueGetMilestonesList200 extends S.Array(Milestone) {
}

export class CreateMilestoneOptionState extends S.Literal("open", "closed") {
}

/**
 * CreateMilestoneOption options for creating a milestone
 */
export class CreateMilestoneOption extends S.Class<CreateMilestoneOption>("CreateMilestoneOption")({
  "description": S.optionalWith(S.String, { nullable: true }),
  "due_on": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(CreateMilestoneOptionState, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * EditMilestoneOption options for editing a milestone
 */
export class EditMilestoneOption extends S.Class<EditMilestoneOption>("EditMilestoneOption")({
  "description": S.optionalWith(S.String, { nullable: true }),
  "due_on": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed
 */
export class NewIssuePinsAllowed extends S.Class<NewIssuePinsAllowed>("NewIssuePinsAllowed")({
  "issues": S.optionalWith(S.Boolean, { nullable: true }),
  "pull_requests": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class NotifyGetRepoListParams extends S.Struct({
  "all": S.optionalWith(S.Boolean, { nullable: true }),
  "status-types": S.optionalWith(S.Array(S.String), { nullable: true }),
  "subject-type": S.optionalWith(S.Array(S.Literal("issue", "pull", "commit", "repository")), { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class NotifyGetRepoList200 extends S.Array(NotificationThread) {
}

export class NotifyReadRepoListParams extends S.Struct({
  "all": S.optionalWith(S.String, { nullable: true }),
  "status-types": S.optionalWith(S.Array(S.String), { nullable: true }),
  "to-status": S.optionalWith(S.String, { nullable: true }),
  "last_read_at": S.optionalWith(S.String, { nullable: true })
}) {
}

export class NotifyReadRepoList205 extends S.Array(NotificationThread) {
}

export class RepoListPullRequestsParamsState extends S.Literal("open", "closed", "all") {
}

export class RepoListPullRequestsParamsSort
  extends S.Literal("oldest", "recentupdate", "leastupdate", "mostcomment", "leastcomment", "priority")
{
}

export class RepoListPullRequestsParams extends S.Struct({
  "state": S.optionalWith(RepoListPullRequestsParamsState, { nullable: true, default: () => "open" as const }),
  "sort": S.optionalWith(RepoListPullRequestsParamsSort, { nullable: true }),
  "milestone": S.optionalWith(S.Int, { nullable: true }),
  "labels": S.optionalWith(S.Array(S.Int), { nullable: true }),
  "poster": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int.pipe(S.greaterThanOrEqualTo(1)), { nullable: true, default: () => 1 as const }),
  "limit": S.optionalWith(S.Int.pipe(S.greaterThanOrEqualTo(0)), { nullable: true })
}) {
}

export class RepoListPullRequests200 extends S.Array(PullRequest) {
}

/**
 * CreatePullRequestOption options when creating a pull request
 */
export class CreatePullRequestOption extends S.Class<CreatePullRequestOption>("CreatePullRequestOption")({
  "assignee": S.optionalWith(S.String, { nullable: true }),
  "assignees": S.optionalWith(S.Array(S.String), { nullable: true }),
  "base": S.optionalWith(S.String, { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  "head": S.optionalWith(S.String, { nullable: true }),
  "labels": S.optionalWith(S.Array(S.Int), { nullable: true }),
  "milestone": S.optionalWith(S.Int, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListPinnedPullRequests200 extends S.Array(PullRequest) {
}

/**
 * EditPullRequestOption options when modify pull request
 */
export class EditPullRequestOption extends S.Class<EditPullRequestOption>("EditPullRequestOption")({
  "allow_maintainer_edit": S.optionalWith(S.Boolean, { nullable: true }),
  "assignee": S.optionalWith(S.String, { nullable: true }),
  "assignees": S.optionalWith(S.Array(S.String), { nullable: true }),
  "base": S.optionalWith(S.String, { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "due_date": S.optionalWith(S.String, { nullable: true }),
  "labels": S.optionalWith(S.Array(S.Int), { nullable: true }),
  "milestone": S.optionalWith(S.Int, { nullable: true }),
  "state": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true }),
  "unset_due_date": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoDownloadPullDiffOrPatchParams extends S.Struct({
  "binary": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoDownloadPullDiffOrPatch200 extends S.String {
}

export class RepoGetPullRequestCommitsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "verification": S.optionalWith(S.Boolean, { nullable: true }),
  "files": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoGetPullRequestCommits200 extends S.Array(Commit) {
}

export class RepoGetPullRequestFilesParamsWhitespace
  extends S.Literal("ignore-all", "ignore-change", "ignore-eol", "show-all")
{
}

export class RepoGetPullRequestFilesParams extends S.Struct({
  "skip-to": S.optionalWith(S.String, { nullable: true }),
  "whitespace": S.optionalWith(RepoGetPullRequestFilesParamsWhitespace, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * ChangedFile store information about files affected by the pull request
 */
export class ChangedFile extends S.Class<ChangedFile>("ChangedFile")({
  "additions": S.optionalWith(S.Int, { nullable: true }),
  "changes": S.optionalWith(S.Int, { nullable: true }),
  "contents_url": S.optionalWith(S.String, { nullable: true }),
  "deletions": S.optionalWith(S.Int, { nullable: true }),
  "filename": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "previous_filename": S.optionalWith(S.String, { nullable: true }),
  "raw_url": S.optionalWith(S.String, { nullable: true }),
  "status": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetPullRequestFiles200 extends S.Array(ChangedFile) {
}

export class MergePullRequestOptionDo
  extends S.Literal("merge", "rebase", "rebase-merge", "squash", "fast-forward-only", "manually-merged")
{
}

/**
 * MergePullRequestForm form for merging Pull Request
 */
export class MergePullRequestOption extends S.Class<MergePullRequestOption>("MergePullRequestOption")({
  "Do": MergePullRequestOptionDo,
  "MergeCommitID": S.optionalWith(S.String, { nullable: true }),
  "MergeMessageField": S.optionalWith(S.String, { nullable: true }),
  "MergeTitleField": S.optionalWith(S.String, { nullable: true }),
  "delete_branch_after_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "force_merge": S.optionalWith(S.Boolean, { nullable: true }),
  "head_commit_id": S.optionalWith(S.String, { nullable: true }),
  "merge_when_checks_succeed": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * ReviewStateType review state type
 */
export class ReviewStateType extends S.String {
}

/**
 * PullReview represents a pull request review
 */
export class PullReview extends S.Class<PullReview>("PullReview")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "comments_count": S.optionalWith(S.Int, { nullable: true }),
  "commit_id": S.optionalWith(S.String, { nullable: true }),
  "dismissed": S.optionalWith(S.Boolean, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "official": S.optionalWith(S.Boolean, { nullable: true }),
  "pull_request_url": S.optionalWith(S.String, { nullable: true }),
  "stale": S.optionalWith(S.Boolean, { nullable: true }),
  "state": S.optionalWith(ReviewStateType, { nullable: true }),
  "submitted_at": S.optionalWith(S.String, { nullable: true }),
  "team": S.optionalWith(Team, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class RepoCreatePullReviewRequests201 extends S.Array(PullReview) {
}

export class RepoListPullReviewsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListPullReviews200 extends S.Array(PullReview) {
}

/**
 * CreatePullReviewComment represent a review comment for creation api
 */
export class CreatePullReviewComment extends S.Class<CreatePullReviewComment>("CreatePullReviewComment")({
  "body": S.optionalWith(S.String, { nullable: true }),
  /**
   * if comment to new file line or 0
   */
  "new_position": S.optionalWith(S.Int, { nullable: true }),
  /**
   * if comment to old file line or 0
   */
  "old_position": S.optionalWith(S.Int, { nullable: true }),
  /**
   * the tree path
   */
  "path": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * CreatePullReviewOptions are options to create a pull review
 */
export class CreatePullReviewOptions extends S.Class<CreatePullReviewOptions>("CreatePullReviewOptions")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "comments": S.optionalWith(S.Array(CreatePullReviewComment), { nullable: true }),
  "commit_id": S.optionalWith(S.String, { nullable: true }),
  "event": S.optionalWith(ReviewStateType, { nullable: true })
}) {
}

/**
 * SubmitPullReviewOptions are options to submit a pending pull review
 */
export class SubmitPullReviewOptions extends S.Class<SubmitPullReviewOptions>("SubmitPullReviewOptions")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "event": S.optionalWith(ReviewStateType, { nullable: true })
}) {
}

/**
 * PullReviewComment represents a comment on a pull request review
 */
export class PullReviewComment extends S.Class<PullReviewComment>("PullReviewComment")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "commit_id": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "diff_hunk": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "original_commit_id": S.optionalWith(S.String, { nullable: true }),
  "original_position": S.optionalWith(S.Int, { nullable: true }),
  "path": S.optionalWith(S.String, { nullable: true }),
  "position": S.optionalWith(S.Int, { nullable: true }),
  "pull_request_review_id": S.optionalWith(S.Int, { nullable: true }),
  "pull_request_url": S.optionalWith(S.String, { nullable: true }),
  "resolver": S.optionalWith(User, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "user": S.optionalWith(User, { nullable: true })
}) {
}

export class RepoGetPullReviewComments200 extends S.Array(PullReviewComment) {
}

/**
 * CreatePullReviewComment represent a review comment for creation api
 */
export class CreatePullReviewCommentOptions
  extends S.Class<CreatePullReviewCommentOptions>("CreatePullReviewCommentOptions")({
    "body": S.optionalWith(S.String, { nullable: true }),
    /**
     * if comment to new file line or 0
     */
    "new_position": S.optionalWith(S.Int, { nullable: true }),
    /**
     * if comment to old file line or 0
     */
    "old_position": S.optionalWith(S.Int, { nullable: true }),
    /**
     * the tree path
     */
    "path": S.optionalWith(S.String, { nullable: true })
  })
{
}

/**
 * DismissPullReviewOptions are options to dismiss a pull review
 */
export class DismissPullReviewOptions extends S.Class<DismissPullReviewOptions>("DismissPullReviewOptions")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "priors": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoUpdatePullRequestParamsStyle extends S.Literal("merge", "rebase") {
}

export class RepoUpdatePullRequestParams extends S.Struct({
  "style": S.optionalWith(RepoUpdatePullRequestParamsStyle, { nullable: true })
}) {
}

export class RepoListPushMirrorsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * PushMirror represents information of a push mirror
 */
export class PushMirror extends S.Class<PushMirror>("PushMirror")({
  "created": S.optionalWith(S.String, { nullable: true }),
  "interval": S.optionalWith(S.String, { nullable: true }),
  "last_error": S.optionalWith(S.String, { nullable: true }),
  "last_update": S.optionalWith(S.String, { nullable: true }),
  "public_key": S.optionalWith(S.String, { nullable: true }),
  "remote_address": S.optionalWith(S.String, { nullable: true }),
  "remote_name": S.optionalWith(S.String, { nullable: true }),
  "repo_name": S.optionalWith(S.String, { nullable: true }),
  "sync_on_commit": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoListPushMirrors200 extends S.Array(PushMirror) {
}

export class CreatePushMirrorOption extends S.Class<CreatePushMirrorOption>("CreatePushMirrorOption")({
  "interval": S.optionalWith(S.String, { nullable: true }),
  "remote_address": S.optionalWith(S.String, { nullable: true }),
  "remote_password": S.optionalWith(S.String, { nullable: true }),
  "remote_username": S.optionalWith(S.String, { nullable: true }),
  "sync_on_commit": S.optionalWith(S.Boolean, { nullable: true }),
  "use_ssh": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class RepoGetRawFileParams extends S.Struct({
  "ref": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListReleasesParams extends S.Struct({
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "pre-release": S.optionalWith(S.Boolean, { nullable: true }),
  "q": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Release represents a repository release
 */
export class Release extends S.Class<Release>("Release")({
  "archive_download_count": S.optionalWith(TagArchiveDownloadCount, { nullable: true }),
  "assets": S.optionalWith(S.Array(Attachment), { nullable: true }),
  "author": S.optionalWith(User, { nullable: true }),
  "body": S.optionalWith(S.String, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "hide_archive_links": S.optionalWith(S.Boolean, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "prerelease": S.optionalWith(S.Boolean, { nullable: true }),
  "published_at": S.optionalWith(S.String, { nullable: true }),
  "tag_name": S.optionalWith(S.String, { nullable: true }),
  "tarball_url": S.optionalWith(S.String, { nullable: true }),
  "target_commitish": S.optionalWith(S.String, { nullable: true }),
  "upload_url": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true }),
  "zipball_url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListReleases200 extends S.Array(Release) {
}

/**
 * CreateReleaseOption options when creating a release
 */
export class CreateReleaseOption extends S.Class<CreateReleaseOption>("CreateReleaseOption")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "hide_archive_links": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "prerelease": S.optionalWith(S.Boolean, { nullable: true }),
  "tag_name": S.String,
  "target_commitish": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * EditReleaseOption options when editing a release
 */
export class EditReleaseOption extends S.Class<EditReleaseOption>("EditReleaseOption")({
  "body": S.optionalWith(S.String, { nullable: true }),
  "draft": S.optionalWith(S.Boolean, { nullable: true }),
  "hide_archive_links": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "prerelease": S.optionalWith(S.Boolean, { nullable: true }),
  "tag_name": S.optionalWith(S.String, { nullable: true }),
  "target_commitish": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListReleaseAttachments200 extends S.Array(Attachment) {
}

export class RepoCreateReleaseAttachmentParams extends S.Struct({
  "name": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoCreateReleaseAttachmentRequest
  extends S.Class<RepoCreateReleaseAttachmentRequest>("RepoCreateReleaseAttachmentRequest")({
    /**
     * attachment to upload (this parameter is incompatible with `external_url`)
     */
    "attachment": S.optionalWith(S.instanceOf(globalThis.Blob), { nullable: true }),
    /**
     * url to external asset (this parameter is incompatible with `attachment`)
     */
    "external_url": S.optionalWith(S.String, { nullable: true })
  })
{
}

export class RepoGetReviewers200 extends S.Array(User) {
}

export class RepoListStargazersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListStargazers200 extends S.Array(User) {
}

export class RepoListStatusesParamsSort
  extends S.Literal("oldest", "recentupdate", "leastupdate", "leastindex", "highestindex")
{
}

export class RepoListStatusesParamsState extends S.Literal("pending", "success", "error", "failure", "warning") {
}

export class RepoListStatusesParams extends S.Struct({
  "sort": S.optionalWith(RepoListStatusesParamsSort, { nullable: true }),
  "state": S.optionalWith(RepoListStatusesParamsState, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListStatuses200 extends S.Array(CommitStatus) {
}

/**
 * CreateStatusOption holds the information needed to create a new CommitStatus for a Commit
 */
export class CreateStatusOption extends S.Class<CreateStatusOption>("CreateStatusOption")({
  "context": S.optionalWith(S.String, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "state": S.optionalWith(CommitStatusState, { nullable: true }),
  "target_url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListSubscribersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoListSubscribers200 extends S.Array(User) {
}

/**
 * TagProtection represents a tag protection
 */
export class TagProtection extends S.Class<TagProtection>("TagProtection")({
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name_pattern": S.optionalWith(S.String, { nullable: true }),
  "updated_at": S.optionalWith(S.String, { nullable: true }),
  "whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class RepoListTagProtection200 extends S.Array(TagProtection) {
}

/**
 * CreateTagProtectionOption options for creating a tag protection
 */
export class CreateTagProtectionOption extends S.Class<CreateTagProtectionOption>("CreateTagProtectionOption")({
  "name_pattern": S.optionalWith(S.String, { nullable: true }),
  "whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * EditTagProtectionOption options for editing a tag protection
 */
export class EditTagProtectionOption extends S.Class<EditTagProtectionOption>("EditTagProtectionOption")({
  "name_pattern": S.optionalWith(S.String, { nullable: true }),
  "whitelist_teams": S.optionalWith(S.Array(S.String), { nullable: true }),
  "whitelist_usernames": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class RepoListTagsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * Tag represents a repository tag
 */
export class Tag extends S.Class<Tag>("Tag")({
  "archive_download_count": S.optionalWith(TagArchiveDownloadCount, { nullable: true }),
  "commit": S.optionalWith(CommitMeta, { nullable: true }),
  "id": S.optionalWith(S.String, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "tarball_url": S.optionalWith(S.String, { nullable: true }),
  "zipball_url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListTags200 extends S.Array(Tag) {
}

/**
 * CreateTagOption options when creating a tag
 */
export class CreateTagOption extends S.Class<CreateTagOption>("CreateTagOption")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "tag_name": S.String,
  "target": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoListTeams200 extends S.Array(Team) {
}

export class RepoTrackedTimesParams extends S.Struct({
  "user": S.optionalWith(S.String, { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class RepoTrackedTimes200 extends S.Array(TrackedTime) {
}

export class UserTrackedTimes200 extends S.Array(TrackedTime) {
}

export class RepoListTopicsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * TopicName a list of repo topic names
 */
export class TopicName extends S.Class<TopicName>("TopicName")({
  "topics": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * RepoTopicOptions a collection of repo topic names
 */
export class RepoTopicOptions extends S.Class<RepoTopicOptions>("RepoTopicOptions")({
  /**
   * list of topic names
   */
  "topics": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class APIInvalidTopicsError extends S.Class<APIInvalidTopicsError>("APIInvalidTopicsError")({
  "invalidTopics": S.optionalWith(S.Array(S.String), { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * TransferRepoOption options when transfer a repository's ownership
 */
export class TransferRepoOption extends S.Class<TransferRepoOption>("TransferRepoOption")({
  "new_owner": S.String,
  /**
   * ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.
   */
  "team_ids": S.optionalWith(S.Array(S.Int), { nullable: true })
}) {
}

/**
 * WikiCommit page commit/revision
 */
export class WikiCommit extends S.Class<WikiCommit>("WikiCommit")({
  "author": S.optionalWith(CommitUser, { nullable: true }),
  "commiter": S.optionalWith(CommitUser, { nullable: true }),
  "message": S.optionalWith(S.String, { nullable: true }),
  "sha": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * WikiPage a wiki page
 */
export class WikiPage extends S.Class<WikiPage>("WikiPage")({
  "commit_count": S.optionalWith(S.Int, { nullable: true }),
  /**
   * Page content, base64 encoded
   */
  "content_base64": S.optionalWith(S.String, { nullable: true }),
  "footer": S.optionalWith(S.String, { nullable: true }),
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "last_commit": S.optionalWith(WikiCommit, { nullable: true }),
  "sidebar": S.optionalWith(S.String, { nullable: true }),
  "sub_url": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetWikiPagesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * WikiPageMetaData wiki page meta information
 */
export class WikiPageMetaData extends S.Class<WikiPageMetaData>("WikiPageMetaData")({
  "html_url": S.optionalWith(S.String, { nullable: true }),
  "last_commit": S.optionalWith(WikiCommit, { nullable: true }),
  "sub_url": S.optionalWith(S.String, { nullable: true }),
  "title": S.optionalWith(S.String, { nullable: true })
}) {
}

export class RepoGetWikiPages200 extends S.Array(WikiPageMetaData) {
}

export class RepoGetWikiPageRevisionsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * WikiCommitList commit/revision list
 */
export class WikiCommitList extends S.Class<WikiCommitList>("WikiCommitList")({
  "commits": S.optionalWith(S.Array(WikiCommit), { nullable: true }),
  "count": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * GenerateRepoOption options when creating repository using a template
 */
export class GenerateRepoOption extends S.Class<GenerateRepoOption>("GenerateRepoOption")({
  /**
   * include avatar of the template repo
   */
  "avatar": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Default branch of the new repository
   */
  "default_branch": S.optionalWith(S.String, { nullable: true }),
  /**
   * Description of the repository to create
   */
  "description": S.optionalWith(S.String, { nullable: true }),
  /**
   * include git content of default branch in template repo
   */
  "git_content": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * include git hooks in template repo
   */
  "git_hooks": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * include labels in template repo
   */
  "labels": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Name of the repository to create
   */
  "name": S.String,
  /**
   * The organization or person who will own the new repository
   */
  "owner": S.String,
  /**
   * Whether the repository is private
   */
  "private": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * include protected branches in template repo
   */
  "protected_branch": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * include topics in template repo
   */
  "topics": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * include webhooks in template repo
   */
  "webhooks": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * GeneralAPISettings contains global api settings exposed by it
 */
export class GeneralAPISettings extends S.Class<GeneralAPISettings>("GeneralAPISettings")({
  "default_git_trees_per_page": S.optionalWith(S.Int, { nullable: true }),
  "default_max_blob_size": S.optionalWith(S.Int, { nullable: true }),
  "default_paging_num": S.optionalWith(S.Int, { nullable: true }),
  "max_response_items": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * GeneralAttachmentSettings contains global Attachment settings exposed by API
 */
export class GeneralAttachmentSettings extends S.Class<GeneralAttachmentSettings>("GeneralAttachmentSettings")({
  "allowed_types": S.optionalWith(S.String, { nullable: true }),
  "enabled": S.optionalWith(S.Boolean, { nullable: true }),
  "max_files": S.optionalWith(S.Int, { nullable: true }),
  "max_size": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * GeneralRepoSettings contains global repository settings exposed by API
 */
export class GeneralRepoSettings extends S.Class<GeneralRepoSettings>("GeneralRepoSettings")({
  "forks_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "http_git_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "lfs_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "migrations_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "mirrors_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "stars_disabled": S.optionalWith(S.Boolean, { nullable: true }),
  "time_tracking_disabled": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * GeneralUISettings contains global ui settings exposed by API
 */
export class GeneralUISettings extends S.Class<GeneralUISettings>("GeneralUISettings")({
  "allowed_reactions": S.optionalWith(S.Array(S.String), { nullable: true }),
  "custom_emojis": S.optionalWith(S.Array(S.String), { nullable: true }),
  "default_theme": S.optionalWith(S.String, { nullable: true })
}) {
}

export class EditTeamOptionPermission extends S.Literal("read", "write", "admin") {
}

/**
 * EditTeamOption options for editing a team
 */
export class EditTeamOption extends S.Class<EditTeamOption>("EditTeamOption")({
  "can_create_org_repo": S.optionalWith(S.Boolean, { nullable: true }),
  "description": S.optionalWith(S.String, { nullable: true }),
  "includes_all_repositories": S.optionalWith(S.Boolean, { nullable: true }),
  "name": S.String,
  "permission": S.optionalWith(EditTeamOptionPermission, { nullable: true }),
  "units": S.optionalWith(S.Array(S.String), { nullable: true }),
  "units_map": S.optionalWith(S.Record({ key: S.String, value: S.Unknown }), { nullable: true })
}) {
}

export class OrgListTeamActivityFeedsParams extends S.Struct({
  "date": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListTeamActivityFeeds200 extends S.Array(Activity) {
}

export class OrgListTeamMembersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListTeamMembers200 extends S.Array(User) {
}

export class OrgListTeamReposParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListTeamRepos200 extends S.Array(Repository) {
}

export class TopicSearchParams extends S.Struct({
  "q": S.String,
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * TopicResponse for returning topics
 */
export class TopicResponse extends S.Class<TopicResponse>("TopicResponse")({
  "created": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "repo_count": S.optionalWith(S.Int, { nullable: true }),
  "topic_name": S.optionalWith(S.String, { nullable: true }),
  "updated": S.optionalWith(S.String, { nullable: true })
}) {
}

export class TopicSearch200 extends S.Array(TopicResponse) {
}

export class APIUnauthorizedError extends S.Class<APIUnauthorizedError>("APIUnauthorizedError")({
  "message": S.optionalWith(S.String, { nullable: true }),
  "url": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserSearchRunJobsParams extends S.Struct({
  "labels": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserSearchRunJobs200 extends S.Array(ActionRunJob) {
}

export class GetUserVariablesListParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class GetUserVariablesList200 extends S.Array(ActionVariable) {
}

export class UserGetOAuth2ApplicationsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OAuth2Application extends S.Class<OAuth2Application>("OAuth2Application")({
  "client_id": S.optionalWith(S.String, { nullable: true }),
  "client_secret": S.optionalWith(S.String, { nullable: true }),
  "confidential_client": S.optionalWith(S.Boolean, { nullable: true }),
  "created": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "redirect_uris": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class UserGetOAuth2Applications200 extends S.Array(OAuth2Application) {
}

export class UserListEmails200 extends S.Array(Email) {
}

/**
 * CreateEmailOption options when creating email addresses
 */
export class CreateEmailOption extends S.Class<CreateEmailOption>("CreateEmailOption")({
  /**
   * email addresses to add
   */
  "emails": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class UserAddEmail201 extends S.Array(Email) {
}

/**
 * DeleteEmailOption options when deleting email addresses
 */
export class DeleteEmailOption extends S.Class<DeleteEmailOption>("DeleteEmailOption")({
  /**
   * email addresses to delete
   */
  "emails": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

export class UserCurrentListFollowersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListFollowers200 extends S.Array(User) {
}

export class UserCurrentListFollowingParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListFollowing200 extends S.Array(User) {
}

export class GetVerificationToken200 extends S.String {
}

/**
 * GPGKeyEmail an email attached to a GPGKey
 */
export class GPGKeyEmail extends S.Class<GPGKeyEmail>("GPGKeyEmail")({
  "email": S.optionalWith(S.String, { nullable: true }),
  "verified": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

/**
 * GPGKey a user GPG key to sign commit and tag in repository
 */
export class GPGKey extends S.Class<GPGKey>("GPGKey")({
  "can_certify": S.optionalWith(S.Boolean, { nullable: true }),
  "can_encrypt_comms": S.optionalWith(S.Boolean, { nullable: true }),
  "can_encrypt_storage": S.optionalWith(S.Boolean, { nullable: true }),
  "can_sign": S.optionalWith(S.Boolean, { nullable: true }),
  "created_at": S.optionalWith(S.String, { nullable: true }),
  "emails": S.optionalWith(S.Array(GPGKeyEmail), { nullable: true }),
  "expires_at": S.optionalWith(S.String, { nullable: true }),
  "id": S.optionalWith(S.Int, { nullable: true }),
  "key_id": S.optionalWith(S.String, { nullable: true }),
  "primary_key_id": S.optionalWith(S.String, { nullable: true }),
  "public_key": S.optionalWith(S.String, { nullable: true }),
  "subkeys": S.optionalWith(S.Array(GPGKey), { nullable: true }),
  "verified": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class UserCurrentListGPGKeysParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListGPGKeys200 extends S.Array(GPGKey) {
}

/**
 * CreateGPGKeyOption options create user GPG key
 */
export class CreateGPGKeyOption extends S.Class<CreateGPGKeyOption>("CreateGPGKeyOption")({
  /**
   * An armored GPG key to add
   */
  "armored_public_key": S.String,
  "armored_signature": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserListHooksParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListHooks200 extends S.Array(Hook) {
}

export class UserCurrentListKeysParams extends S.Struct({
  "fingerprint": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListKeys200 extends S.Array(PublicKey) {
}

export class UserListBlockedUsersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListBlockedUsers200 extends S.Array(BlockedUser) {
}

export class OrgListCurrentUserOrgsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListCurrentUserOrgs200 extends S.Array(Organization) {
}

export class UserListQuotaArtifactsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListQuotaAttachmentsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListQuotaPackagesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListReposParamsOrderBy extends S.Literal(
  "name",
  "id",
  "newest",
  "oldest",
  "recentupdate",
  "leastupdate",
  "reversealphabetically",
  "alphabetically",
  "reversesize",
  "size",
  "reversegitsize",
  "gitsize",
  "reverselfssize",
  "lfssize",
  "moststars",
  "feweststars",
  "mostforks",
  "fewestforks"
) {
}

export class UserCurrentListReposParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "order_by": S.optionalWith(UserCurrentListReposParamsOrderBy, { nullable: true })
}) {
}

export class UserCurrentListRepos200 extends S.Array(Repository) {
}

/**
 * UserSettings represents user settings
 */
export class UserSettings extends S.Class<UserSettings>("UserSettings")({
  "description": S.optionalWith(S.String, { nullable: true }),
  "diff_view_style": S.optionalWith(S.String, { nullable: true }),
  "enable_repo_unit_hints": S.optionalWith(S.Boolean, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "hide_activity": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Privacy
   */
  "hide_email": S.optionalWith(S.Boolean, { nullable: true }),
  "hide_pronouns": S.optionalWith(S.Boolean, { nullable: true }),
  "language": S.optionalWith(S.String, { nullable: true }),
  "location": S.optionalWith(S.String, { nullable: true }),
  "pronouns": S.optionalWith(S.String, { nullable: true }),
  "theme": S.optionalWith(S.String, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

/**
 * UserSettingsOptions represents options to change user settings
 */
export class UserSettingsOptions extends S.Class<UserSettingsOptions>("UserSettingsOptions")({
  "description": S.optionalWith(S.String, { nullable: true }),
  "diff_view_style": S.optionalWith(S.String, { nullable: true }),
  "enable_repo_unit_hints": S.optionalWith(S.Boolean, { nullable: true }),
  "full_name": S.optionalWith(S.String, { nullable: true }),
  "hide_activity": S.optionalWith(S.Boolean, { nullable: true }),
  /**
   * Privacy
   */
  "hide_email": S.optionalWith(S.Boolean, { nullable: true }),
  "hide_pronouns": S.optionalWith(S.Boolean, { nullable: true }),
  "language": S.optionalWith(S.String, { nullable: true }),
  "location": S.optionalWith(S.String, { nullable: true }),
  "pronouns": S.optionalWith(S.String, { nullable: true }),
  "theme": S.optionalWith(S.String, { nullable: true }),
  "website": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserCurrentListStarredParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListStarred200 extends S.Array(Repository) {
}

export class UserGetStopWatchesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

/**
 * StopWatch represent a running stopwatch
 */
export class StopWatch extends S.Class<StopWatch>("StopWatch")({
  "created": S.optionalWith(S.String, { nullable: true }),
  "duration": S.optionalWith(S.String, { nullable: true }),
  "issue_index": S.optionalWith(S.Int, { nullable: true }),
  "issue_title": S.optionalWith(S.String, { nullable: true }),
  "repo_name": S.optionalWith(S.String, { nullable: true }),
  "repo_owner_name": S.optionalWith(S.String, { nullable: true }),
  "seconds": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserGetStopWatches200 extends S.Array(StopWatch) {
}

export class UserCurrentListSubscriptionsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserCurrentListSubscriptions200 extends S.Array(Repository) {
}

export class UserListTeamsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListTeams200 extends S.Array(Team) {
}

export class UserCurrentTrackedTimesParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true }),
  "since": S.optionalWith(S.String, { nullable: true }),
  "before": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserCurrentTrackedTimes200 extends S.Array(TrackedTime) {
}

export class UserSearchParams extends S.Struct({
  "q": S.optionalWith(S.String, { nullable: true }),
  "uid": S.optionalWith(S.Int, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserSearch200 extends S.Struct({
  "data": S.optionalWith(S.Array(User), { nullable: true }),
  "ok": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class UserListActivityFeedsParams extends S.Struct({
  "only-performed-by": S.optionalWith(S.Boolean, { nullable: true }),
  "date": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListActivityFeeds200 extends S.Array(Activity) {
}

export class UserListFollowersParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListFollowers200 extends S.Array(User) {
}

export class UserListFollowingParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListFollowing200 extends S.Array(User) {
}

export class UserListGPGKeysParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListGPGKeys200 extends S.Array(GPGKey) {
}

/**
 * TimeStamp defines a timestamp
 */
export class TimeStamp extends S.Int {
}

/**
 * UserHeatmapData represents the data needed to create a heatmap
 */
export class UserHeatmapData extends S.Class<UserHeatmapData>("UserHeatmapData")({
  "contributions": S.optionalWith(S.Int, { nullable: true }),
  "timestamp": S.optionalWith(TimeStamp, { nullable: true })
}) {
}

export class UserGetHeatmapData200 extends S.Array(UserHeatmapData) {
}

export class UserListKeysParams extends S.Struct({
  "fingerprint": S.optionalWith(S.String, { nullable: true }),
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListKeys200 extends S.Array(PublicKey) {
}

export class OrgListUserOrgsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class OrgListUserOrgs200 extends S.Array(Organization) {
}

/**
 * OrganizationPermissions list different users permissions on an organization
 */
export class OrganizationPermissions extends S.Class<OrganizationPermissions>("OrganizationPermissions")({
  "can_create_repository": S.optionalWith(S.Boolean, { nullable: true }),
  "can_read": S.optionalWith(S.Boolean, { nullable: true }),
  "can_write": S.optionalWith(S.Boolean, { nullable: true }),
  "is_admin": S.optionalWith(S.Boolean, { nullable: true }),
  "is_owner": S.optionalWith(S.Boolean, { nullable: true })
}) {
}

export class UserListReposParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListRepos200 extends S.Array(Repository) {
}

export class UserListStarredParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListStarred200 extends S.Array(Repository) {
}

export class UserListSubscriptionsParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class UserListSubscriptions200 extends S.Array(Repository) {
}

export class UserGetTokensParams extends S.Struct({
  "page": S.optionalWith(S.Int, { nullable: true }),
  "limit": S.optionalWith(S.Int, { nullable: true })
}) {
}

export class AccessToken extends S.Class<AccessToken>("AccessToken")({
  "id": S.optionalWith(S.Int, { nullable: true }),
  "name": S.optionalWith(S.String, { nullable: true }),
  "scopes": S.optionalWith(S.Array(S.String), { nullable: true }),
  "sha1": S.optionalWith(S.String, { nullable: true }),
  "token_last_eight": S.optionalWith(S.String, { nullable: true })
}) {
}

export class UserGetTokens200 extends S.Array(AccessToken) {
}

/**
 * CreateAccessTokenOption options when create access token
 */
export class CreateAccessTokenOption extends S.Class<CreateAccessTokenOption>("CreateAccessTokenOption")({
  "name": S.String,
  "scopes": S.optionalWith(S.Array(S.String), { nullable: true })
}) {
}

/**
 * ServerVersion wraps the version of the server
 */
export class ServerVersion extends S.Class<ServerVersion>("ServerVersion")({
  "version": S.optionalWith(S.String, { nullable: true })
}) {
}

export const make = (
  httpClient: HttpClient.HttpClient,
  options: {
    readonly transformClient?: ((client: HttpClient.HttpClient) => Effect.Effect<HttpClient.HttpClient>) | undefined
  } = {}
): Client => {
  const unexpectedStatus = (response: HttpClientResponse.HttpClientResponse) =>
    Effect.flatMap(
      Effect.orElseSucceed(response.json, () => "Unexpected status code"),
      (description) =>
        Effect.fail(
          new HttpClientError.ResponseError({
            request: response.request,
            response,
            reason: "StatusCode",
            description: typeof description === "string" ? description : JSON.stringify(description)
          })
        )
    )
  const withResponse: <A, E>(
    f: (response: HttpClientResponse.HttpClientResponse) => Effect.Effect<A, E>
  ) => (
    request: HttpClientRequest.HttpClientRequest
  ) => Effect.Effect<any, any> = options.transformClient
    ? (f) => (request) =>
      Effect.flatMap(
        Effect.flatMap(options.transformClient!(httpClient), (client) => client.execute(request)),
        f
      )
    : (f) => (request) => Effect.flatMap(httpClient.execute(request), f)
  const decodeSuccess = <A, I, R>(schema: S.Schema<A, I, R>) => (response: HttpClientResponse.HttpClientResponse) =>
    HttpClientResponse.schemaBodyJson(schema)(response)
  const decodeError =
    <const Tag extends string, A, I, R>(tag: Tag, schema: S.Schema<A, I, R>) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      Effect.flatMap(
        HttpClientResponse.schemaBodyJson(schema)(response),
        (cause) => Effect.fail(ClientError(tag, cause, response))
      )
  return {
    httpClient,
    "activitypubInstanceActor": () =>
      HttpClientRequest.get(`/activitypub/actor`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActivityPub),
          orElse: unexpectedStatus
        }))
      ),
    "activitypubInstanceActorInbox": () =>
      HttpClientRequest.post(`/activitypub/actor/inbox`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "activitypubRepository": (repositoryId) =>
      HttpClientRequest.get(`/activitypub/repository-id/${repositoryId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActivityPub),
          orElse: unexpectedStatus
        }))
      ),
    "activitypubRepositoryInbox": (repositoryId, options) =>
      HttpClientRequest.post(`/activitypub/repository-id/${repositoryId}/inbox`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "activitypubPerson": (userId) =>
      HttpClientRequest.get(`/activitypub/user-id/${userId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActivityPub),
          orElse: unexpectedStatus
        }))
      ),
    "activitypubPersonInbox": (userId) =>
      HttpClientRequest.post(`/activitypub/user-id/${userId}/inbox`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminCronList": (options) =>
      HttpClientRequest.get(`/admin/cron`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminCronList200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminCronRun": (task) =>
      HttpClientRequest.post(`/admin/cron/${task}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminGetAllEmails": (options) =>
      HttpClientRequest.get(`/admin/emails`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminGetAllEmails200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminSearchEmails": (options) =>
      HttpClientRequest.get(`/admin/emails/search`).pipe(
        HttpClientRequest.setUrlParams({
          "q": options?.["q"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminSearchEmails200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminListHooks": (options) =>
      HttpClientRequest.get(`/admin/hooks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminListHooks200),
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateHook": () =>
      HttpClientRequest.post(`/admin/hooks`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetHook": (id) =>
      HttpClientRequest.get(`/admin/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          orElse: unexpectedStatus
        }))
      ),
    "adminDeleteHook": (id) =>
      HttpClientRequest.del(`/admin/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminEditHook": (id) =>
      HttpClientRequest.patch(`/admin/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetAllOrgs": (options) =>
      HttpClientRequest.get(`/admin/orgs`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminGetAllOrgs200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminListQuotaGroups": () =>
      HttpClientRequest.get(`/admin/quota/groups`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaGroupList),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateQuotaGroup": (options) =>
      HttpClientRequest.post(`/admin/quota/groups`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaGroup),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetQuotaGroup": (quotagroup) =>
      HttpClientRequest.get(`/admin/quota/groups/${quotagroup}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaGroup),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "adminDeleteQuotaGroup": (quotagroup) =>
      HttpClientRequest.del(`/admin/quota/groups/${quotagroup}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminAddRuleToQuotaGroup": (quotagroup, quotarule) =>
      HttpClientRequest.put(`/admin/quota/groups/${quotagroup}/rules/${quotarule}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminRemoveRuleFromQuotaGroup": (quotagroup, quotarule) =>
      HttpClientRequest.del(`/admin/quota/groups/${quotagroup}/rules/${quotarule}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminListUsersInQuotaGroup": (quotagroup) =>
      HttpClientRequest.get(`/admin/quota/groups/${quotagroup}/users`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminListUsersInQuotaGroup200),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "adminAddUserToQuotaGroup": (quotagroup, username) =>
      HttpClientRequest.put(`/admin/quota/groups/${quotagroup}/users/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminRemoveUserFromQuotaGroup": (quotagroup, username) =>
      HttpClientRequest.del(`/admin/quota/groups/${quotagroup}/users/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminListQuotaRules": () =>
      HttpClientRequest.get(`/admin/quota/rules`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminListQuotaRules200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateQuotaRule": (options) =>
      HttpClientRequest.post(`/admin/quota/rules`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaRuleInfo),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetQuotaRule": (quotarule) =>
      HttpClientRequest.get(`/admin/quota/rules/${quotarule}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaRuleInfo),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "adminDEleteQuotaRule": (quotarule) =>
      HttpClientRequest.del(`/admin/quota/rules/${quotarule}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminEditQuotaRule": (quotarule, options) =>
      HttpClientRequest.patch(`/admin/quota/rules/${quotarule}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaRuleInfo),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminSearchRunJobs": (options) =>
      HttpClientRequest.get(`/admin/runners/jobs`).pipe(
        HttpClientRequest.setUrlParams({ "labels": options?.["labels"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminSearchRunJobs200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetRunnerRegistrationToken": () =>
      HttpClientRequest.get(`/admin/runners/registration-token`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminUnadoptedList": (options) =>
      HttpClientRequest.get(`/admin/unadopted`).pipe(
        HttpClientRequest.setUrlParams({
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "pattern": options?.["pattern"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminUnadoptedList200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminAdoptRepository": (owner, repo) =>
      HttpClientRequest.post(`/admin/unadopted/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminDeleteUnadoptedRepository": (owner, repo) =>
      HttpClientRequest.del(`/admin/unadopted/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminSearchUsers": (options) =>
      HttpClientRequest.get(`/admin/users`).pipe(
        HttpClientRequest.setUrlParams({
          "source_id": options?.["source_id"] as any,
          "login_name": options?.["login_name"] as any,
          "sort": options?.["sort"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AdminSearchUsers200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateUser": (options) =>
      HttpClientRequest.post(`/admin/users`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(User),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminDeleteUser": (username, options) =>
      HttpClientRequest.del(`/admin/users/${username}`).pipe(
        HttpClientRequest.setUrlParams({ "purge": options?.["purge"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminEditUser": (username, options) =>
      HttpClientRequest.patch(`/admin/users/${username}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(User),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminCreatePublicKey": (username) =>
      HttpClientRequest.post(`/admin/users/${username}/keys`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PublicKey),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminDeleteUserPublicKey": (username, id) =>
      HttpClientRequest.del(`/admin/users/${username}/keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateOrg": (username) =>
      HttpClientRequest.post(`/admin/users/${username}/orgs`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Organization),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminGetUserQuota": (username) =>
      HttpClientRequest.get(`/admin/users/${username}/quota`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaInfo),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "adminSetUserQuotaGroups": (username, options) =>
      HttpClientRequest.post(`/admin/users/${username}/quota/groups`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminRenameUser": (username, options) =>
      HttpClientRequest.post(`/admin/users/${username}/rename`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "adminCreateRepo": (username, options) =>
      HttpClientRequest.post(`/admin/users/${username}/repos`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "listGitignoresTemplates": () =>
      HttpClientRequest.get(`/gitignore/templates`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListGitignoresTemplates200),
          orElse: unexpectedStatus
        }))
      ),
    "getGitignoreTemplateInfo": (name) =>
      HttpClientRequest.get(`/gitignore/templates/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GitignoreTemplateInfo),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "listLabelTemplates": () =>
      HttpClientRequest.get(`/label/templates`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListLabelTemplates200),
          orElse: unexpectedStatus
        }))
      ),
    "getLabelTemplateInfo": (name) =>
      HttpClientRequest.get(`/label/templates/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GetLabelTemplateInfo200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "listLicenseTemplates": () =>
      HttpClientRequest.get(`/licenses`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListLicenseTemplates200),
          orElse: unexpectedStatus
        }))
      ),
    "getLicenseTemplateInfo": (name) =>
      HttpClientRequest.get(`/licenses/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(LicenseTemplateInfo),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "renderMarkdown": (options) =>
      HttpClientRequest.post(`/markdown`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RenderMarkdown200),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "renderMarkdownRaw": () =>
      HttpClientRequest.post(`/markdown/raw`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RenderMarkdownRaw200),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "renderMarkup": (options) =>
      HttpClientRequest.post(`/markup`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RenderMarkup200),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "getNodeInfo": () =>
      HttpClientRequest.get(`/nodeinfo`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NodeInfo),
          orElse: unexpectedStatus
        }))
      ),
    "notifyGetList": (options) =>
      HttpClientRequest.get(`/notifications`).pipe(
        HttpClientRequest.setUrlParams({
          "all": options?.["all"] as any,
          "status-types": options?.["status-types"] as any,
          "subject-type": options?.["subject-type"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotifyGetList200),
          orElse: unexpectedStatus
        }))
      ),
    "notifyReadList": (options) =>
      HttpClientRequest.put(`/notifications`).pipe(
        HttpClientRequest.setUrlParams({
          "last_read_at": options?.["last_read_at"] as any,
          "all": options?.["all"] as any,
          "status-types": options?.["status-types"] as any,
          "to-status": options?.["to-status"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotifyReadList205),
          orElse: unexpectedStatus
        }))
      ),
    "notifyNewAvailable": () =>
      HttpClientRequest.get(`/notifications/new`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotificationCount),
          orElse: unexpectedStatus
        }))
      ),
    "notifyGetThread": (id) =>
      HttpClientRequest.get(`/notifications/threads/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotificationThread),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "notifyReadThread": (id, options) =>
      HttpClientRequest.patch(`/notifications/threads/${id}`).pipe(
        HttpClientRequest.setUrlParams({ "to-status": options?.["to-status"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotificationThread),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "createOrgRepoDeprecated": (org) =>
      HttpClientRequest.post(`/org/${org}/repos`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "orgGetAll": (options) =>
      HttpClientRequest.get(`/orgs`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgGetAll200),
          orElse: unexpectedStatus
        }))
      ),
    "orgCreate": () =>
      HttpClientRequest.post(`/orgs`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Organization),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "orgGet": (org) =>
      HttpClientRequest.get(`/orgs/${org}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Organization),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgDelete": (org) =>
      HttpClientRequest.del(`/orgs/${org}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgEdit": (org, options) =>
      HttpClientRequest.patch(`/orgs/${org}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Organization),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "orgSearchRunJobs": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/actions/runners/jobs`).pipe(
        HttpClientRequest.setUrlParams({ "labels": options?.["labels"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgSearchRunJobs200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "orgGetRunnerRegistrationToken": (org) =>
      HttpClientRequest.get(`/orgs/${org}/actions/runners/registration-token`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListActionsSecrets": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/actions/secrets`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListActionsSecrets200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "updateOrgSecret": (org, secretname) =>
      HttpClientRequest.put(`/orgs/${org}/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteOrgSecret": (org, secretname) =>
      HttpClientRequest.del(`/orgs/${org}/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getOrgVariablesList": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/actions/variables`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GetOrgVariablesList200),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "getOrgVariable": (org, variablename) =>
      HttpClientRequest.get(`/orgs/${org}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionVariable),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "updateOrgVariable": (org, variablename) =>
      HttpClientRequest.put(`/orgs/${org}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "createOrgVariable": (org, variablename) =>
      HttpClientRequest.post(`/orgs/${org}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteOrgVariable": (org, variablename) =>
      HttpClientRequest.del(`/orgs/${org}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionVariable),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListActivityFeeds": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/activities/feeds`).pipe(
        HttpClientRequest.setUrlParams({
          "date": options?.["date"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListActivityFeeds200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgUpdateAvatar": (org) =>
      HttpClientRequest.post(`/orgs/${org}/avatar`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgDeleteAvatar": (org) =>
      HttpClientRequest.del(`/orgs/${org}/avatar`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgBlockUser": (org, username) =>
      HttpClientRequest.put(`/orgs/${org}/block/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListHooks": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/hooks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListHooks200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgCreateHook": (org) =>
      HttpClientRequest.post(`/orgs/${org}/hooks`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgGetHook": (org, id) =>
      HttpClientRequest.get(`/orgs/${org}/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgDeleteHook": (org, id) =>
      HttpClientRequest.del(`/orgs/${org}/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgEditHook": (org, id) =>
      HttpClientRequest.patch(`/orgs/${org}/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListLabels": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/labels`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListLabels200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgCreateLabel": (org) =>
      HttpClientRequest.post(`/orgs/${org}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "orgGetLabel": (org, id) =>
      HttpClientRequest.get(`/orgs/${org}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgDeleteLabel": (org, id) =>
      HttpClientRequest.del(`/orgs/${org}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgEditLabel": (org, id) =>
      HttpClientRequest.patch(`/orgs/${org}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "orgListBlockedUsers": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/list_blocked`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListBlockedUsers200),
          orElse: unexpectedStatus
        }))
      ),
    "orgListMembers": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/members`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListMembers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgIsMember": (org, username) =>
      HttpClientRequest.get(`/orgs/${org}/members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          "303": () => Effect.void,
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgDeleteMember": (org, username) =>
      HttpClientRequest.del(`/orgs/${org}/members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListPublicMembers": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/public_members`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListPublicMembers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgIsPublicMember": (org, username) =>
      HttpClientRequest.get(`/orgs/${org}/public_members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgPublicizeMember": (org, username) =>
      HttpClientRequest.put(`/orgs/${org}/public_members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgConcealMember": (org, username) =>
      HttpClientRequest.del(`/orgs/${org}/public_members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgGetQuota": (org) =>
      HttpClientRequest.get(`/orgs/${org}/quota`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaInfo),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListQuotaArtifacts": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/quota/artifacts`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedArtifactList),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListQuotaAttachments": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/quota/attachments`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedAttachmentList),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgCheckQuota": (org) =>
      HttpClientRequest.get(`/orgs/${org}/quota/check`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListQuotaPackages": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/quota/packages`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedPackageList),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "renameOrg": (org, options) =>
      HttpClientRequest.post(`/orgs/${org}/rename`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListRepos": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/repos`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListRepos200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "createOrgRepo": (org) =>
      HttpClientRequest.post(`/orgs/${org}/repos`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeams": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/teams`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListTeams200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgCreateTeam": (org, options) =>
      HttpClientRequest.post(`/orgs/${org}/teams`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Team),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "teamSearch": (org, options) =>
      HttpClientRequest.get(`/orgs/${org}/teams/search`).pipe(
        HttpClientRequest.setUrlParams({
          "q": options?.["q"] as any,
          "include_desc": options?.["include_desc"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TeamSearch200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgUnblockUser": (org, username) =>
      HttpClientRequest.put(`/orgs/${org}/unblock/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "listPackages": (owner, options) =>
      HttpClientRequest.get(`/packages/${owner}`).pipe(
        HttpClientRequest.setUrlParams({
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "type": options?.["type"] as any,
          "q": options?.["q"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListPackages200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "linkPackage": (owner, type, name, repoName) =>
      HttpClientRequest.post(`/packages/${owner}/${type}/${name}/-/link/${repoName}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "unlinkPackage": (owner, type, name) =>
      HttpClientRequest.post(`/packages/${owner}/${type}/${name}/-/unlink`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getPackage": (owner, type, name, version) =>
      HttpClientRequest.get(`/packages/${owner}/${type}/${name}/${version}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Package),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "deletePackage": (owner, type, name, version) =>
      HttpClientRequest.del(`/packages/${owner}/${type}/${name}/${version}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "listPackageFiles": (owner, type, name, version) =>
      HttpClientRequest.get(`/packages/${owner}/${type}/${name}/${version}/files`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListPackageFiles200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueSearchIssues": (options) =>
      HttpClientRequest.get(`/repos/issues/search`).pipe(
        HttpClientRequest.setUrlParams({
          "state": options?.["state"] as any,
          "labels": options?.["labels"] as any,
          "milestones": options?.["milestones"] as any,
          "q": options?.["q"] as any,
          "priority_repo_id": options?.["priority_repo_id"] as any,
          "type": options?.["type"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "assigned": options?.["assigned"] as any,
          "created": options?.["created"] as any,
          "mentioned": options?.["mentioned"] as any,
          "review_requested": options?.["review_requested"] as any,
          "reviewed": options?.["reviewed"] as any,
          "owner": options?.["owner"] as any,
          "team": options?.["team"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueSearchIssues200),
          "400": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoMigrate": (options) =>
      HttpClientRequest.post(`/repos/migrate`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoSearch": (options) =>
      HttpClientRequest.get(`/repos/search`).pipe(
        HttpClientRequest.setUrlParams({
          "q": options?.["q"] as any,
          "topic": options?.["topic"] as any,
          "includeDesc": options?.["includeDesc"] as any,
          "uid": options?.["uid"] as any,
          "priority_owner_id": options?.["priority_owner_id"] as any,
          "team_id": options?.["team_id"] as any,
          "starredBy": options?.["starredBy"] as any,
          "private": options?.["private"] as any,
          "is_private": options?.["is_private"] as any,
          "template": options?.["template"] as any,
          "archived": options?.["archived"] as any,
          "mode": options?.["mode"] as any,
          "exclusive": options?.["exclusive"] as any,
          "sort": options?.["sort"] as any,
          "order": options?.["order"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(SearchResults),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGet": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDelete": (owner, repo) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEdit": (owner, repo, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoSearchRunJobs": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/runners/jobs`).pipe(
        HttpClientRequest.setUrlParams({ "labels": options?.["labels"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoSearchRunJobs200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetRunnerRegistrationToken": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/runners/registration-token`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListActionsSecrets": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/secrets`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListActionsSecrets200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "updateRepoSecret": (owner, repo, secretname) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteRepoSecret": (owner, repo, secretname) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "ListActionTasks": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/tasks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionTaskResponse),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "409": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getRepoVariablesList": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/variables`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GetRepoVariablesList200),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "getRepoVariable": (owner, repo, variablename) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionVariable),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "updateRepoVariable": (owner, repo, variablename, options) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/actions/variables/${variablename}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "createRepoVariable": (owner, repo, variablename, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/actions/variables/${variablename}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteRepoVariable": (owner, repo, variablename) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionVariable),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "DispatchWorkflow": (owner, repo, workflowname, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/actions/workflows/${workflowname}/dispatches`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(DispatchWorkflowRun),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListActivityFeeds": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/activities/feeds`).pipe(
        HttpClientRequest.setUrlParams({
          "date": options?.["date"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListActivityFeeds200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetArchive": (owner, repo, archive) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/archive/${archive}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetAssignees": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/assignees`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetAssignees200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoUpdateAvatar": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/avatar`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteAvatar": (owner, repo) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/avatar`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListBranchProtection": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/branch_protections`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListBranchProtection200),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateBranchProtection": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/branch_protections`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(BranchProtection),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetBranchProtection": (owner, repo, name) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/branch_protections/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(BranchProtection),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteBranchProtection": (owner, repo, name) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/branch_protections/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditBranchProtection": (owner, repo, name, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/branch_protections/${name}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(BranchProtection),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "repoListBranches": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/branches`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListBranches200),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateBranch": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/branches`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Branch),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "403": () => Effect.void,
          "404": () => Effect.void,
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetBranch": (owner, repo, branch) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/branches/${branch}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Branch),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteBranch": (owner, repo, branch) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/branches/${branch}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoUpdateBranch": (owner, repo, branch, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/branches/${branch}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListCollaborators": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/collaborators`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListCollaborators200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCheckCollaborator": (owner, repo, collaborator) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/collaborators/${collaborator}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoAddCollaborator": (owner, repo, collaborator, options) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/collaborators/${collaborator}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteCollaborator": (owner, repo, collaborator) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/collaborators/${collaborator}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetRepoPermissions": (owner, repo, collaborator) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/collaborators/${collaborator}/permission`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoCollaboratorPermission),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetAllCommits": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/commits`).pipe(
        HttpClientRequest.setUrlParams({
          "sha": options?.["sha"] as any,
          "path": options?.["path"] as any,
          "stat": options?.["stat"] as any,
          "verification": options?.["verification"] as any,
          "files": options?.["files"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "not": options?.["not"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetAllCommits200),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetCombinedStatusByRef": (owner, repo, ref, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/commits/${ref}/status`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(CombinedStatus),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListStatusesByRef": (owner, repo, ref, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/commits/${ref}/statuses`).pipe(
        HttpClientRequest.setUrlParams({
          "sort": options?.["sort"] as any,
          "state": options?.["state"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListStatusesByRef200),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetCommitPullRequest": (owner, repo, sha) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/commits/${sha}/pull`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullRequest),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCompareDiff": (owner, repo, basehead) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/compare/${basehead}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Compare),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetContentsList": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/contents`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetContentsList200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoChangeFiles": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/contents`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(FilesResponse),
          "403": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetContents": (owner, repo, filepath, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/contents/${filepath}`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ContentsResponse),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoUpdateFile": (owner, repo, filepath) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/contents/${filepath}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(FileResponse),
          "403": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateFile": (owner, repo, filepath, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/contents/${filepath}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(FileResponse),
          "403": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteFile": (owner, repo, filepath, options) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/contents/${filepath}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(FileDeleteResponse),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIError", APIError),
          "404": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoApplyDiffPatch": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/diffpatch`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(FileResponse),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetEditorConfig": (owner, repo, filepath, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/editorconfig/${filepath}`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListFlags": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/flags`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListFlags200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoReplaceAllFlags": (owner, repo, options) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/flags`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteAllFlags": (owner, repo) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/flags`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoCheckFlag": (owner, repo, flag) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/flags/${flag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoAddFlag": (owner, repo, flag) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/flags/${flag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteFlag": (owner, repo, flag) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/flags/${flag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "listForks": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/forks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ListForks200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "createFork": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/forks`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "GetBlob": (owner, repo, sha) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/blobs/${sha}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GitBlobResponse),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetSingleCommit": (owner, repo, sha, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/commits/${sha}`).pipe(
        HttpClientRequest.setUrlParams({
          "stat": options?.["stat"] as any,
          "verification": options?.["verification"] as any,
          "files": options?.["files"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Commit),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoDownloadCommitDiffOrPatch": (owner, repo, sha, diffType) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/commits/${sha}.${diffType}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoDownloadCommitDiffOrPatch200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetNote": (owner, repo, sha, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/notes/${sha}`).pipe(
        HttpClientRequest.setUrlParams({
          "verification": options?.["verification"] as any,
          "files": options?.["files"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Note),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoSetNote": (owner, repo, sha, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/git/notes/${sha}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Note),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoRemoveNote": (owner, repo, sha) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/git/notes/${sha}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListAllGitRefs": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/refs`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListAllGitRefs200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListGitRefs": (owner, repo, ref) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/refs/${ref}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListGitRefs200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "GetAnnotatedTag": (owner, repo, sha) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/tags/${sha}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AnnotatedTag),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "GetTree": (owner, repo, sha, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/git/trees/${sha}`).pipe(
        HttpClientRequest.setUrlParams({
          "recursive": options?.["recursive"] as any,
          "page": options?.["page"] as any,
          "per_page": options?.["per_page"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GitTreeResponse),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListHooks": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/hooks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListHooks200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateHook": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/hooks`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListGitHooks": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/hooks/git`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListGitHooks200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetGitHook": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/hooks/git/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GitHook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteGitHook": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/hooks/git/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditGitHook": (owner, repo, id, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/hooks/git/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GitHook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetHook": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteHook": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditHook": (owner, repo, id, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/hooks/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoTestHook": (owner, repo, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/hooks/${id}/tests`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetIssueConfig": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issue_config`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueConfig),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoValidateIssueConfig": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issue_config/validate`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueConfigValidation),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetIssueTemplates": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issue_templates`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetIssueTemplates200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueListIssues": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues`).pipe(
        HttpClientRequest.setUrlParams({
          "state": options?.["state"] as any,
          "labels": options?.["labels"] as any,
          "q": options?.["q"] as any,
          "type": options?.["type"] as any,
          "milestones": options?.["milestones"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "created_by": options?.["created_by"] as any,
          "assigned_by": options?.["assigned_by"] as any,
          "mentioned_by": options?.["mentioned_by"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "sort": options?.["sort"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListIssues200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateIssue": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "412": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetRepoComments": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/comments`).pipe(
        HttpClientRequest.setUrlParams({
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetRepoComments200),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetComment": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/comments/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Comment),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteComment": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/comments/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditComment": (owner, repo, id) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/comments/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Comment),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueListIssueCommentAttachments": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/comments/${id}/assets`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListIssueCommentAttachments200),
          "404": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateIssueCommentAttachment": (owner, repo, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/comments/${id}/assets`).pipe(
        HttpClientRequest.setUrlParams({
          "name": options?.["name"] as any,
          "updated_at": options?.["updated_at"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueGetIssueCommentAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/comments/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteIssueCommentAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/comments/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditIssueCommentAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/comments/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueGetCommentReactions": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/comments/${id}/reactions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetCommentReactions200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issuePostCommentReaction": (owner, repo, id) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/comments/${id}/reactions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "200": decodeSuccess(Reaction),
          "201": decodeSuccess(Reaction),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteCommentReaction": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/comments/${id}/reactions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListPinnedIssues": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/pinned`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListPinnedIssues200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetIssue": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueDelete": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditIssue": (owner, repo, index, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/${index}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "412": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "issueListIssueAttachments": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/assets`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListIssueAttachments200),
          "404": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateIssueAttachment": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/assets`).pipe(
        HttpClientRequest.setUrlParams({
          "name": options?.["name"] as any,
          "updated_at": options?.["updated_at"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueGetIssueAttachment": (owner, repo, index, attachmentId) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteIssueAttachment": (owner, repo, index, attachmentId) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditIssueAttachment": (owner, repo, index, attachmentId) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/${index}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueListBlocks": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/blocks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListBlocks200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateIssueBlocking": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/blocks`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueRemoveIssueBlocking": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/blocks`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetComments": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/comments`).pipe(
        HttpClientRequest.setUrlParams({ "since": options?.["since"] as any, "before": options?.["before"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetComments200),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateComment": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/comments`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Comment),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteCommentDeprecated": (owner, repo, index, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/comments/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditCommentDeprecated": (owner, repo, index, id) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/${index}/comments/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Comment),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditIssueDeadline": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/deadline`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueDeadline),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueListIssueDependencies": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/dependencies`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListIssueDependencies200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateIssueDependencies": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/dependencies`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueRemoveIssueDependencies": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/dependencies`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Issue),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetLabels": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetLabels200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueReplaceLabels": (owner, repo, index) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/issues/${index}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueReplaceLabels200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueAddLabel": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueAddLabel200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueClearLabels": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueRemoveLabel": (owner, repo, index, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "pinIssue": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/pin`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "unpinIssue": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/pin`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "moveIssuePin": (owner, repo, index, position) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/issues/${index}/pin/${position}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueGetIssueReactions": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/reactions`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetIssueReactions200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issuePostIssueReaction": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/reactions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "200": decodeSuccess(Reaction),
          "201": decodeSuccess(Reaction),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteIssueReaction": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/reactions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteStopWatch": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/stopwatch/delete`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          "403": () => Effect.void,
          "409": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueStartStopWatch": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/stopwatch/start`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "403": () => Effect.void,
          "409": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueStopStopWatch": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/stopwatch/stop`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "403": () => Effect.void,
          "409": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueSubscriptions": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/subscriptions`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueSubscriptions200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCheckSubscription": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/subscriptions/check`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WatchInfo),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueAddSubscription": (owner, repo, index, user) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/issues/${index}/subscriptions/${user}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          "201": () => Effect.void,
          "304": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteSubscription": (owner, repo, index, user) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/subscriptions/${user}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          "201": () => Effect.void,
          "304": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueGetCommentsAndTimeline": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/timeline`).pipe(
        HttpClientRequest.setUrlParams({
          "since": options?.["since"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "before": options?.["before"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetCommentsAndTimeline200),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "500": decodeError("APIInternalServerError", APIInternalServerError),
          orElse: unexpectedStatus
        }))
      ),
    "issueTrackedTimes": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/issues/${index}/times`).pipe(
        HttpClientRequest.setUrlParams({
          "user": options?.["user"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueTrackedTimes200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueAddTime": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/issues/${index}/times`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TrackedTime),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueResetTime": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/times`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteTime": (owner, repo, index, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/issues/${index}/times/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListKeys": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/keys`).pipe(
        HttpClientRequest.setUrlParams({
          "key_id": options?.["key_id"] as any,
          "fingerprint": options?.["fingerprint"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListKeys200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateKey": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/keys`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(DeployKey),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetKey": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(DeployKey),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteKey": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueListLabels": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/labels`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueListLabels200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateLabel": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/labels`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetLabel": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteLabel": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditLabel": (owner, repo, id) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/labels/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Label),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetLanguages": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/languages`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetLanguages200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetRawFileOrLFS": (owner, repo, filepath, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/media/${filepath}`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetMilestonesList": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/milestones`).pipe(
        HttpClientRequest.setUrlParams({
          "state": options?.["state"] as any,
          "name": options?.["name"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(IssueGetMilestonesList200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueCreateMilestone": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/milestones`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Milestone),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueGetMilestone": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/milestones/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Milestone),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "issueDeleteMilestone": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/milestones/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "issueEditMilestone": (owner, repo, id, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/milestones/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Milestone),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoMirrorSync": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/mirror-sync`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoNewPinAllowed": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/new_pin_allowed`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NewIssuePinsAllowed),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "notifyGetRepoList": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/notifications`).pipe(
        HttpClientRequest.setUrlParams({
          "all": options?.["all"] as any,
          "status-types": options?.["status-types"] as any,
          "subject-type": options?.["subject-type"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotifyGetRepoList200),
          orElse: unexpectedStatus
        }))
      ),
    "notifyReadRepoList": (owner, repo, options) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/notifications`).pipe(
        HttpClientRequest.setUrlParams({
          "all": options?.["all"] as any,
          "status-types": options?.["status-types"] as any,
          "to-status": options?.["to-status"] as any,
          "last_read_at": options?.["last_read_at"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(NotifyReadRepoList205),
          orElse: unexpectedStatus
        }))
      ),
    "repoListPullRequests": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls`).pipe(
        HttpClientRequest.setUrlParams({
          "state": options?.["state"] as any,
          "sort": options?.["sort"] as any,
          "milestone": options?.["milestone"] as any,
          "labels": options?.["labels"] as any,
          "poster": options?.["poster"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListPullRequests200),
          "404": decodeError("APINotFound", APINotFound),
          "500": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreatePullRequest": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullRequest),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListPinnedPullRequests": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/pinned`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListPinnedPullRequests200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullRequestByBaseHead": (owner, repo, base, head) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${base}/${head}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullRequest),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullRequest": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullRequest),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoEditPullRequest": (owner, repo, index, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/pulls/${index}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullRequest),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "412": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoDownloadPullDiffOrPatch": (owner, repo, index, diffType, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}.${diffType}`).pipe(
        HttpClientRequest.setUrlParams({ "binary": options?.["binary"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoDownloadPullDiffOrPatch200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullRequestCommits": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/commits`).pipe(
        HttpClientRequest.setUrlParams({
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "verification": options?.["verification"] as any,
          "files": options?.["files"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetPullRequestCommits200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullRequestFiles": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/files`).pipe(
        HttpClientRequest.setUrlParams({
          "skip-to": options?.["skip-to"] as any,
          "whitespace": options?.["whitespace"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetPullRequestFiles200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoPullRequestIsMerged": (owner, repo, index) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/merge`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "204": () => Effect.void,
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoMergePullRequest": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/merge`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "200": () => Effect.void,
          "405": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoCancelScheduledAutoMerge": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/pulls/${index}/merge`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoCreatePullReviewRequests": (owner, repo, index) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/requested_reviewers`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoCreatePullReviewRequests201),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeletePullReviewRequests": (owner, repo, index) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/pulls/${index}/requested_reviewers`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListPullReviews": (owner, repo, index, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/reviews`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListPullReviews200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreatePullReview": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/reviews`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReview),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullReview": (owner, repo, index, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReview),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoSubmitPullReview": (owner, repo, index, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReview),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeletePullReview": (owner, repo, index, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullReviewComments": (owner, repo, index, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/comments`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetPullReviewComments200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreatePullReviewComment": (owner, repo, index, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/comments`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReviewComment),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPullReviewComment": (owner, repo, index, id, comment) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/comments/${comment}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReviewComment),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeletePullReviewComment": (owner, repo, index, id, comment) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/comments/${comment}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDismissPullReview": (owner, repo, index, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/dismissals`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReview),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoUnDismissPullReview": (owner, repo, index, id) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/reviews/${id}/undismissals`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PullReview),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoUpdatePullRequest": (owner, repo, index, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/pulls/${index}/update`).pipe(
        HttpClientRequest.setUrlParams({ "style": options?.["style"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "200": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListPushMirrors": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/push_mirrors`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListPushMirrors200),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoAddPushMirror": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/push_mirrors`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PushMirror),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoPushMirrorSync": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/push_mirrors-sync`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "200": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetPushMirrorByRemoteName": (owner, repo, name) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/push_mirrors/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PushMirror),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeletePushMirror": (owner, repo, name) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/push_mirrors/${name}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetRawFile": (owner, repo, filepath, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/raw/${filepath}`).pipe(
        HttpClientRequest.setUrlParams({ "ref": options?.["ref"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListReleases": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases`).pipe(
        HttpClientRequest.setUrlParams({
          "draft": options?.["draft"] as any,
          "pre-release": options?.["pre-release"] as any,
          "q": options?.["q"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListReleases200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateRelease": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/releases`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Release),
          "404": decodeError("APINotFound", APINotFound),
          "409": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetLatestRelease": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases/latest`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Release),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetReleaseByTag": (owner, repo, tag) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases/tags/${tag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Release),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteReleaseByTag": (owner, repo, tag) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/releases/tags/${tag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetRelease": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Release),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteRelease": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/releases/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditRelease": (owner, repo, id, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/releases/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Release),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListReleaseAttachments": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases/${id}/assets`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListReleaseAttachments200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateReleaseAttachment": (owner, repo, id, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/releases/${id}/assets`).pipe(
        HttpClientRequest.setUrlParams({ "name": options.params?.["name"] as any }),
        HttpClientRequest.bodyFormDataRecord(options.payload as any),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetReleaseAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/releases/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteReleaseAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/releases/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditReleaseAttachment": (owner, repo, id, attachmentId) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/releases/${id}/assets/${attachmentId}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Attachment),
          "404": decodeError("APINotFound", APINotFound),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetReviewers": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/reviewers`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetReviewers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoSigningKey": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/signing-key.gpg`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          orElse: unexpectedStatus
        }))
      ),
    "repoListStargazers": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/stargazers`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListStargazers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListStatuses": (owner, repo, sha, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/statuses/${sha}`).pipe(
        HttpClientRequest.setUrlParams({
          "sort": options?.["sort"] as any,
          "state": options?.["state"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListStatuses200),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateStatus": (owner, repo, sha, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/statuses/${sha}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(CommitStatus),
          "400": decodeError("APIError", APIError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListSubscribers": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/subscribers`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListSubscribers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentCheckSubscription": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/subscription`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WatchInfo),
          "404": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentPutSubscription": (owner, repo) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/subscription`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WatchInfo),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentDeleteSubscription": (owner, repo) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/subscription`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListTagProtection": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/tag_protections`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListTagProtection200),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateTagProtection": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/tag_protections`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TagProtection),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetTagProtection": (owner, repo, id) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/tag_protections/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TagProtection),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteTagProtection": (owner, repo, id) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/tag_protections/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditTagProtection": (owner, repo, id, options) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/tag_protections/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TagProtection),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          orElse: unexpectedStatus
        }))
      ),
    "repoListTags": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/tags`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListTags200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateTag": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/tags`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Tag),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "405": () => Effect.void,
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetTag": (owner, repo, tag) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/tags/${tag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Tag),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteTag": (owner, repo, tag) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/tags/${tag}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          "405": () => Effect.void,
          "409": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoListTeams": (owner, repo) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/teams`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoListTeams200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCheckTeam": (owner, repo, team) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/teams/${team}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Team),
          "404": decodeError("APINotFound", APINotFound),
          "405": decodeError("APIError", APIError),
          orElse: unexpectedStatus
        }))
      ),
    "repoAddTeam": (owner, repo, team) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/teams/${team}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "405": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteTeam": (owner, repo, team) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/teams/${team}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "405": decodeError("APIError", APIError),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoTrackedTimes": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/times`).pipe(
        HttpClientRequest.setUrlParams({
          "user": options?.["user"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoTrackedTimes200),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userTrackedTimes": (owner, repo, user) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/times/${user}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserTrackedTimes200),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoListTopics": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/topics`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TopicName),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoUpdateTopics": (owner, repo, options) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/topics`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIInvalidTopicsError", APIInvalidTopicsError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoAddTopic": (owner, repo, topic) =>
      HttpClientRequest.put(`/repos/${owner}/${repo}/topics/${topic}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIInvalidTopicsError", APIInvalidTopicsError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteTopic": (owner, repo, topic) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/topics/${topic}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIInvalidTopicsError", APIInvalidTopicsError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoTransfer": (owner, repo, options) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/transfer`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "acceptRepoTransfer": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/transfer/accept`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "rejectRepoTransfer": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/transfer/reject`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoCreateWikiPage": (owner, repo) =>
      HttpClientRequest.post(`/repos/${owner}/${repo}/wiki/new`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WikiPage),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetWikiPage": (owner, repo, pageName) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/wiki/page/${pageName}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WikiPage),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoDeleteWikiPage": (owner, repo, pageName) =>
      HttpClientRequest.del(`/repos/${owner}/${repo}/wiki/page/${pageName}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoEditWikiPage": (owner, repo, pageName) =>
      HttpClientRequest.patch(`/repos/${owner}/${repo}/wiki/page/${pageName}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WikiPage),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "423": decodeError("APIRepoArchivedError", APIRepoArchivedError),
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetWikiPages": (owner, repo, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/wiki/pages`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(RepoGetWikiPages200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "repoGetWikiPageRevisions": (owner, repo, pageName, options) =>
      HttpClientRequest.get(`/repos/${owner}/${repo}/wiki/revisions/${pageName}`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(WikiCommitList),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "generateRepo": (templateOwner, templateRepo, options) =>
      HttpClientRequest.post(`/repos/${templateOwner}/${templateRepo}/generate`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "repoGetByID": (id) =>
      HttpClientRequest.get(`/repositories/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "getGeneralAPISettings": () =>
      HttpClientRequest.get(`/settings/api`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GeneralAPISettings),
          orElse: unexpectedStatus
        }))
      ),
    "getGeneralAttachmentSettings": () =>
      HttpClientRequest.get(`/settings/attachment`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GeneralAttachmentSettings),
          orElse: unexpectedStatus
        }))
      ),
    "getGeneralRepositorySettings": () =>
      HttpClientRequest.get(`/settings/repository`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GeneralRepoSettings),
          orElse: unexpectedStatus
        }))
      ),
    "getGeneralUISettings": () =>
      HttpClientRequest.get(`/settings/ui`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GeneralUISettings),
          orElse: unexpectedStatus
        }))
      ),
    "getSigningKey": () =>
      HttpClientRequest.get(`/signing-key.gpg`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          orElse: unexpectedStatus
        }))
      ),
    "orgGetTeam": (id) =>
      HttpClientRequest.get(`/teams/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Team),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgDeleteTeam": (id) =>
      HttpClientRequest.del(`/teams/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgEditTeam": (id, options) =>
      HttpClientRequest.patch(`/teams/${id}`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Team),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeamActivityFeeds": (id, options) =>
      HttpClientRequest.get(`/teams/${id}/activities/feeds`).pipe(
        HttpClientRequest.setUrlParams({
          "date": options?.["date"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListTeamActivityFeeds200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeamMembers": (id, options) =>
      HttpClientRequest.get(`/teams/${id}/members`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListTeamMembers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeamMember": (id, username) =>
      HttpClientRequest.get(`/teams/${id}/members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(User),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgAddTeamMember": (id, username) =>
      HttpClientRequest.put(`/teams/${id}/members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgRemoveTeamMember": (id, username) =>
      HttpClientRequest.del(`/teams/${id}/members/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeamRepos": (id, options) =>
      HttpClientRequest.get(`/teams/${id}/repos`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListTeamRepos200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListTeamRepo": (id, org, repo) =>
      HttpClientRequest.get(`/teams/${id}/repos/${org}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgAddTeamRepository": (id, org, repo) =>
      HttpClientRequest.put(`/teams/${id}/repos/${org}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "orgRemoveTeamRepository": (id, org, repo) =>
      HttpClientRequest.del(`/teams/${id}/repos/${org}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "topicSearch": (options) =>
      HttpClientRequest.get(`/topics/search`).pipe(
        HttpClientRequest.setUrlParams({
          "q": options?.["q"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(TopicSearch200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userGetCurrent": () =>
      HttpClientRequest.get(`/user`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(User),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userSearchRunJobs": (options) =>
      HttpClientRequest.get(`/user/actions/runners/jobs`).pipe(
        HttpClientRequest.setUrlParams({ "labels": options?.["labels"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserSearchRunJobs200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userGetRunnerRegistrationToken": () =>
      HttpClientRequest.get(`/user/actions/runners/registration-token`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "updateUserSecret": (secretname) =>
      HttpClientRequest.put(`/user/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteUserSecret": (secretname) =>
      HttpClientRequest.del(`/user/actions/secrets/${secretname}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getUserVariablesList": (options) =>
      HttpClientRequest.get(`/user/actions/variables`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GetUserVariablesList200),
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "getUserVariable": (variablename) =>
      HttpClientRequest.get(`/user/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ActionVariable),
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "updateUserVariable": (variablename) =>
      HttpClientRequest.put(`/user/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "createUserVariable": (variablename) =>
      HttpClientRequest.post(`/user/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "deleteUserVariable": (variablename) =>
      HttpClientRequest.del(`/user/actions/variables/${variablename}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "201": () => Effect.void,
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userGetOAuth2Applications": (options) =>
      HttpClientRequest.get(`/user/applications/oauth2`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserGetOAuth2Applications200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCreateOAuth2Application": () =>
      HttpClientRequest.post(`/user/applications/oauth2`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OAuth2Application),
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userGetOAuth2Application": (id) =>
      HttpClientRequest.get(`/user/applications/oauth2/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OAuth2Application),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userDeleteOAuth2Application": (id) =>
      HttpClientRequest.del(`/user/applications/oauth2/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userUpdateOAuth2Application": (id) =>
      HttpClientRequest.patch(`/user/applications/oauth2/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OAuth2Application),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userUpdateAvatar": () =>
      HttpClientRequest.post(`/user/avatar`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userDeleteAvatar": () =>
      HttpClientRequest.del(`/user/avatar`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userBlockUser": (username) =>
      HttpClientRequest.put(`/user/block/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userListEmails": () =>
      HttpClientRequest.get(`/user/emails`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListEmails200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userAddEmail": (options) =>
      HttpClientRequest.post(`/user/emails`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserAddEmail201),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "userDeleteEmail": (options) =>
      HttpClientRequest.del(`/user/emails`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListFollowers": (options) =>
      HttpClientRequest.get(`/user/followers`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListFollowers200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListFollowing": (options) =>
      HttpClientRequest.get(`/user/following`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListFollowing200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentCheckFollowing": (username) =>
      HttpClientRequest.get(`/user/following/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentPutFollow": (username) =>
      HttpClientRequest.put(`/user/following/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentDeleteFollow": (username) =>
      HttpClientRequest.del(`/user/following/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getVerificationToken": () =>
      HttpClientRequest.get(`/user/gpg_key_token`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GetVerificationToken200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userVerifyGPGKey": () =>
      HttpClientRequest.post(`/user/gpg_key_verify`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GPGKey),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListGPGKeys": (options) =>
      HttpClientRequest.get(`/user/gpg_keys`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListGPGKeys200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentPostGPGKey": (options) =>
      HttpClientRequest.post(`/user/gpg_keys`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GPGKey),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentGetGPGKey": (id) =>
      HttpClientRequest.get(`/user/gpg_keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(GPGKey),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentDeleteGPGKey": (id) =>
      HttpClientRequest.del(`/user/gpg_keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userListHooks": (options) =>
      HttpClientRequest.get(`/user/hooks`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListHooks200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCreateHook": () =>
      HttpClientRequest.post(`/user/hooks`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userGetHook": (id) =>
      HttpClientRequest.get(`/user/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userDeleteHook": (id) =>
      HttpClientRequest.del(`/user/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userEditHook": (id) =>
      HttpClientRequest.patch(`/user/hooks/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Hook),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListKeys": (options) =>
      HttpClientRequest.get(`/user/keys`).pipe(
        HttpClientRequest.setUrlParams({
          "fingerprint": options?.["fingerprint"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListKeys200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentPostKey": () =>
      HttpClientRequest.post(`/user/keys`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PublicKey),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentGetKey": (id) =>
      HttpClientRequest.get(`/user/keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(PublicKey),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentDeleteKey": (id) =>
      HttpClientRequest.del(`/user/keys/${id}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userListBlockedUsers": (options) =>
      HttpClientRequest.get(`/user/list_blocked`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListBlockedUsers200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "orgListCurrentUserOrgs": (options) =>
      HttpClientRequest.get(`/user/orgs`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListCurrentUserOrgs200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userGetQuota": () =>
      HttpClientRequest.get(`/user/quota`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaInfo),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userListQuotaArtifacts": (options) =>
      HttpClientRequest.get(`/user/quota/artifacts`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedArtifactList),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userListQuotaAttachments": (options) =>
      HttpClientRequest.get(`/user/quota/attachments`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedAttachmentList),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCheckQuota": () =>
      HttpClientRequest.get(`/user/quota/check`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          "200": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userListQuotaPackages": (options) =>
      HttpClientRequest.get(`/user/quota/packages`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(QuotaUsedPackageList),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListRepos": (options) =>
      HttpClientRequest.get(`/user/repos`).pipe(
        HttpClientRequest.setUrlParams({
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "order_by": options?.["order_by"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListRepos200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          orElse: unexpectedStatus
        }))
      ),
    "createCurrentUserRepo": () =>
      HttpClientRequest.post(`/user/repos`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(Repository),
          "400": decodeError("APIError", APIError),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "422": decodeError("APIValidationError", APIValidationError),
          "409": () => Effect.void,
          "413": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getUserSettings": () =>
      HttpClientRequest.get(`/user/settings`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserSettings),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "updateUserSettings": (options) =>
      HttpClientRequest.patch(`/user/settings`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserSettings),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListStarred": (options) =>
      HttpClientRequest.get(`/user/starred`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListStarred200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentCheckStarring": (owner, repo) =>
      HttpClientRequest.get(`/user/starred/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentPutStar": (owner, repo) =>
      HttpClientRequest.put(`/user/starred/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentDeleteStar": (owner, repo) =>
      HttpClientRequest.del(`/user/starred/${owner}/${repo}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userGetStopWatches": (options) =>
      HttpClientRequest.get(`/user/stopwatches`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserGetStopWatches200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentListSubscriptions": (options) =>
      HttpClientRequest.get(`/user/subscriptions`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentListSubscriptions200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userListTeams": (options) =>
      HttpClientRequest.get(`/user/teams`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListTeams200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userCurrentTrackedTimes": (options) =>
      HttpClientRequest.get(`/user/times`).pipe(
        HttpClientRequest.setUrlParams({
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any,
          "since": options?.["since"] as any,
          "before": options?.["before"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserCurrentTrackedTimes200),
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          orElse: unexpectedStatus
        }))
      ),
    "userUnblockUser": (username) =>
      HttpClientRequest.put(`/user/unblock/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "401": decodeError("APIUnauthorizedError", APIUnauthorizedError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIValidationError", APIValidationError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userSearch": (options) =>
      HttpClientRequest.get(`/users/search`).pipe(
        HttpClientRequest.setUrlParams({
          "q": options?.["q"] as any,
          "uid": options?.["uid"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserSearch200),
          orElse: unexpectedStatus
        }))
      ),
    "userGet": (username) =>
      HttpClientRequest.get(`/users/${username}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(User),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListActivityFeeds": (username, options) =>
      HttpClientRequest.get(`/users/${username}/activities/feeds`).pipe(
        HttpClientRequest.setUrlParams({
          "only-performed-by": options?.["only-performed-by"] as any,
          "date": options?.["date"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListActivityFeeds200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListFollowers": (username, options) =>
      HttpClientRequest.get(`/users/${username}/followers`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListFollowers200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListFollowing": (username, options) =>
      HttpClientRequest.get(`/users/${username}/following`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListFollowing200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCheckFollowing": (username, target) =>
      HttpClientRequest.get(`/users/${username}/following/${target}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "404": decodeError("APINotFound", APINotFound),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "userListGPGKeys": (username, options) =>
      HttpClientRequest.get(`/users/${username}/gpg_keys`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListGPGKeys200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userGetHeatmapData": (username) =>
      HttpClientRequest.get(`/users/${username}/heatmap`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserGetHeatmapData200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListKeys": (username, options) =>
      HttpClientRequest.get(`/users/${username}/keys`).pipe(
        HttpClientRequest.setUrlParams({
          "fingerprint": options?.["fingerprint"] as any,
          "page": options?.["page"] as any,
          "limit": options?.["limit"] as any
        }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListKeys200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgListUserOrgs": (username, options) =>
      HttpClientRequest.get(`/users/${username}/orgs`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrgListUserOrgs200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "orgGetUserPermissions": (username, org) =>
      HttpClientRequest.get(`/users/${username}/orgs/${org}/permissions`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(OrganizationPermissions),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListRepos": (username, options) =>
      HttpClientRequest.get(`/users/${username}/repos`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListRepos200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListStarred": (username, options) =>
      HttpClientRequest.get(`/users/${username}/starred`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListStarred200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userListSubscriptions": (username, options) =>
      HttpClientRequest.get(`/users/${username}/subscriptions`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserListSubscriptions200),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userGetTokens": (username, options) =>
      HttpClientRequest.get(`/users/${username}/tokens`).pipe(
        HttpClientRequest.setUrlParams({ "page": options?.["page"] as any, "limit": options?.["limit"] as any }),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(UserGetTokens200),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userCreateToken": (username, options) =>
      HttpClientRequest.post(`/users/${username}/tokens`).pipe(
        HttpClientRequest.bodyUnsafeJson(options),
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(AccessToken),
          "400": decodeError("APIError", APIError),
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          orElse: unexpectedStatus
        }))
      ),
    "userDeleteAccessToken": (username, token) =>
      HttpClientRequest.del(`/users/${username}/tokens/${token}`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "403": decodeError("APIForbiddenError", APIForbiddenError),
          "404": decodeError("APINotFound", APINotFound),
          "422": decodeError("APIError", APIError),
          "204": () => Effect.void,
          orElse: unexpectedStatus
        }))
      ),
    "getVersion": () =>
      HttpClientRequest.get(`/version`).pipe(
        withResponse(HttpClientResponse.matchStatus({
          "2xx": decodeSuccess(ServerVersion),
          orElse: unexpectedStatus
        }))
      )
  }
}

export interface Client {
  readonly httpClient: HttpClient.HttpClient
  /**
   * Returns the instance's Actor
   */
  readonly "activitypubInstanceActor": () => Effect.Effect<
    typeof ActivityPub.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Send to the inbox
   */
  readonly "activitypubInstanceActorInbox": () => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Returns the Repository actor for a repo
   */
  readonly "activitypubRepository": (
    repositoryId: string
  ) => Effect.Effect<typeof ActivityPub.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Send to the inbox
   */
  readonly "activitypubRepositoryInbox": (
    repositoryId: string,
    options: typeof ForgeLike.Encoded
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Returns the Person actor for a user
   */
  readonly "activitypubPerson": (
    userId: string
  ) => Effect.Effect<typeof ActivityPub.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Send to the inbox
   */
  readonly "activitypubPersonInbox": (
    userId: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * List cron tasks
   */
  readonly "adminCronList": (
    options?: typeof AdminCronListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminCronList200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Run cron task
   */
  readonly "adminCronRun": (
    task: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List all emails
   */
  readonly "adminGetAllEmails": (
    options?: typeof AdminGetAllEmailsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminGetAllEmails200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Search all emails
   */
  readonly "adminSearchEmails": (
    options?: typeof AdminSearchEmailsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminSearchEmails200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List system's webhooks
   */
  readonly "adminListHooks": (
    options?: typeof AdminListHooksParams.Encoded | undefined
  ) => Effect.Effect<typeof AdminListHooks200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Create a hook
   */
  readonly "adminCreateHook": () => Effect.Effect<typeof Hook.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Get a hook
   */
  readonly "adminGetHook": (id: string) => Effect.Effect<typeof Hook.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Delete a hook
   */
  readonly "adminDeleteHook": (id: string) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Update a hook
   */
  readonly "adminEditHook": (
    id: string
  ) => Effect.Effect<typeof Hook.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * List all organizations
   */
  readonly "adminGetAllOrgs": (
    options?: typeof AdminGetAllOrgsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminGetAllOrgs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the available quota groups
   */
  readonly "adminListQuotaGroups": () => Effect.Effect<
    typeof QuotaGroupList.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a new quota group
   */
  readonly "adminCreateQuotaGroup": (
    options: typeof CreateQuotaGroupOptions.Encoded
  ) => Effect.Effect<
    typeof QuotaGroup.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get information about the quota group
   */
  readonly "adminGetQuotaGroup": (
    quotagroup: string
  ) => Effect.Effect<
    typeof QuotaGroup.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a quota group
   */
  readonly "adminDeleteQuotaGroup": (
    quotagroup: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Adds a rule to a quota group
   */
  readonly "adminAddRuleToQuotaGroup": (
    quotagroup: string,
    quotarule: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Removes a rule from a quota group
   */
  readonly "adminRemoveRuleFromQuotaGroup": (
    quotagroup: string,
    quotarule: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List users in a quota group
   */
  readonly "adminListUsersInQuotaGroup": (
    quotagroup: string
  ) => Effect.Effect<
    typeof AdminListUsersInQuotaGroup200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a user to a quota group
   */
  readonly "adminAddUserToQuotaGroup": (
    quotagroup: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Remove a user from a quota group
   */
  readonly "adminRemoveUserFromQuotaGroup": (
    quotagroup: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the available quota rules
   */
  readonly "adminListQuotaRules": () => Effect.Effect<
    typeof AdminListQuotaRules200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a new quota rule
   */
  readonly "adminCreateQuotaRule": (
    options: typeof CreateQuotaRuleOptions.Encoded
  ) => Effect.Effect<
    typeof QuotaRuleInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get information about a quota rule
   */
  readonly "adminGetQuotaRule": (
    quotarule: string
  ) => Effect.Effect<
    typeof QuotaRuleInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Deletes a quota rule
   */
  readonly "adminDEleteQuotaRule": (
    quotarule: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Change an existing quota rule
   */
  readonly "adminEditQuotaRule": (
    quotarule: string,
    options: typeof EditQuotaRuleOptions.Encoded
  ) => Effect.Effect<
    typeof QuotaRuleInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Search action jobs according filter conditions
   */
  readonly "adminSearchRunJobs": (
    options?: typeof AdminSearchRunJobsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminSearchRunJobs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Get an global actions runner registration token
   */
  readonly "adminGetRunnerRegistrationToken": () => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * List unadopted repositories
   */
  readonly "adminUnadoptedList": (
    options?: typeof AdminUnadoptedListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminUnadoptedList200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Adopt unadopted files as a repository
   */
  readonly "adminAdoptRepository": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete unadopted files
   */
  readonly "adminDeleteUnadoptedRepository": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Search users according filter conditions
   */
  readonly "adminSearchUsers": (
    options?: typeof AdminSearchUsersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof AdminSearchUsers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a user
   */
  readonly "adminCreateUser": (
    options: typeof CreateUserOption.Encoded
  ) => Effect.Effect<
    typeof User.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete a user
   */
  readonly "adminDeleteUser": (
    username: string,
    options?: typeof AdminDeleteUserParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Edit an existing user
   */
  readonly "adminEditUser": (
    username: string,
    options: typeof EditUserOption.Encoded
  ) => Effect.Effect<
    typeof User.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Add a public key on behalf of a user
   */
  readonly "adminCreatePublicKey": (
    username: string
  ) => Effect.Effect<
    typeof PublicKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete a user's public key
   */
  readonly "adminDeleteUserPublicKey": (
    username: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create an organization
   */
  readonly "adminCreateOrg": (
    username: string
  ) => Effect.Effect<
    typeof Organization.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get the user's quota info
   */
  readonly "adminGetUserQuota": (
    username: string
  ) => Effect.Effect<
    typeof QuotaInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Set the user's quota groups to a given list.
   */
  readonly "adminSetUserQuotaGroups": (
    username: string,
    options: typeof SetUserQuotaGroupsOptions.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Rename a user
   */
  readonly "adminRenameUser": (
    username: string,
    options: typeof RenameUserOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Create a repository on behalf of a user
   */
  readonly "adminCreateRepo": (
    username: string,
    options: typeof CreateRepoOption.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Returns a list of all gitignore templates
   */
  readonly "listGitignoresTemplates": () => Effect.Effect<
    typeof ListGitignoresTemplates200.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Returns information about a gitignore template
   */
  readonly "getGitignoreTemplateInfo": (
    name: string
  ) => Effect.Effect<
    typeof GitignoreTemplateInfo.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Returns a list of all label templates
   */
  readonly "listLabelTemplates": () => Effect.Effect<
    typeof ListLabelTemplates200.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Returns all labels in a template
   */
  readonly "getLabelTemplateInfo": (
    name: string
  ) => Effect.Effect<
    typeof GetLabelTemplateInfo200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Returns a list of all license templates
   */
  readonly "listLicenseTemplates": () => Effect.Effect<
    typeof ListLicenseTemplates200.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Returns information about a license template
   */
  readonly "getLicenseTemplateInfo": (
    name: string
  ) => Effect.Effect<
    typeof LicenseTemplateInfo.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Render a markdown document as HTML
   */
  readonly "renderMarkdown": (
    options: typeof MarkdownOption.Encoded
  ) => Effect.Effect<
    typeof RenderMarkdown200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Render raw markdown as HTML
   */
  readonly "renderMarkdownRaw": () => Effect.Effect<
    typeof RenderMarkdownRaw200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Render a markup document as HTML
   */
  readonly "renderMarkup": (
    options: typeof MarkupOption.Encoded
  ) => Effect.Effect<
    typeof RenderMarkup200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Returns the nodeinfo of the Forgejo application
   */
  readonly "getNodeInfo": () => Effect.Effect<typeof NodeInfo.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * List users's notification threads
   */
  readonly "notifyGetList": (
    options?: typeof NotifyGetListParams.Encoded | undefined
  ) => Effect.Effect<typeof NotifyGetList200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Mark notification threads as read, pinned or unread
   */
  readonly "notifyReadList": (
    options?: typeof NotifyReadListParams.Encoded | undefined
  ) => Effect.Effect<typeof NotifyReadList205.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Check if unread notifications exist
   */
  readonly "notifyNewAvailable": () => Effect.Effect<
    typeof NotificationCount.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Get notification thread by ID
   */
  readonly "notifyGetThread": (
    id: string
  ) => Effect.Effect<
    typeof NotificationThread.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Mark notification thread as read by ID
   */
  readonly "notifyReadThread": (
    id: string,
    options?: typeof NotifyReadThreadParams.Encoded | undefined
  ) => Effect.Effect<
    typeof NotificationThread.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a repository in an organization
   */
  readonly "createOrgRepoDeprecated": (
    org: string
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get list of organizations
   */
  readonly "orgGetAll": (
    options?: typeof OrgGetAllParams.Encoded | undefined
  ) => Effect.Effect<typeof OrgGetAll200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Create an organization
   */
  readonly "orgCreate": () => Effect.Effect<
    typeof Organization.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get an organization
   */
  readonly "orgGet": (
    org: string
  ) => Effect.Effect<
    typeof Organization.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete an organization
   */
  readonly "orgDelete": (
    org: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit an organization
   */
  readonly "orgEdit": (
    org: string,
    options: typeof EditOrgOption.Encoded
  ) => Effect.Effect<
    typeof Organization.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Search for organization's action jobs according filter conditions
   */
  readonly "orgSearchRunJobs": (
    org: string,
    options?: typeof OrgSearchRunJobsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgSearchRunJobs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Get an organization's actions runner registration token
   */
  readonly "orgGetRunnerRegistrationToken": (
    org: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * List an organization's actions secrets
   */
  readonly "orgListActionsSecrets": (
    org: string,
    options?: typeof OrgListActionsSecretsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListActionsSecrets200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create or Update a secret value in an organization
   */
  readonly "updateOrgSecret": (
    org: string,
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a secret in an organization
   */
  readonly "deleteOrgSecret": (
    org: string,
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get an org-level variables list
   */
  readonly "getOrgVariablesList": (
    org: string,
    options?: typeof GetOrgVariablesListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof GetOrgVariablesList200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get an org-level variable
   */
  readonly "getOrgVariable": (
    org: string,
    variablename: string
  ) => Effect.Effect<
    typeof ActionVariable.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update an org-level variable
   */
  readonly "updateOrgVariable": (
    org: string,
    variablename: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create an org-level variable
   */
  readonly "createOrgVariable": (
    org: string,
    variablename: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete an org-level variable
   */
  readonly "deleteOrgVariable": (
    org: string,
    variablename: string
  ) => Effect.Effect<
    typeof ActionVariable.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List an organization's activity feeds
   */
  readonly "orgListActivityFeeds": (
    org: string,
    options?: typeof OrgListActivityFeedsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListActivityFeeds200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update Avatar
   */
  readonly "orgUpdateAvatar": (
    org: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete Avatar
   */
  readonly "orgDeleteAvatar": (
    org: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Blocks a user from the organization
   */
  readonly "orgBlockUser": (
    org: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List an organization's webhooks
   */
  readonly "orgListHooks": (
    org: string,
    options?: typeof OrgListHooksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListHooks200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a hook
   */
  readonly "orgCreateHook": (
    org: string
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a hook
   */
  readonly "orgGetHook": (
    org: string,
    id: string
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a hook
   */
  readonly "orgDeleteHook": (
    org: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a hook
   */
  readonly "orgEditHook": (
    org: string,
    id: string
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List an organization's labels
   */
  readonly "orgListLabels": (
    org: string,
    options?: typeof OrgListLabelsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListLabels200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a label for an organization
   */
  readonly "orgCreateLabel": (
    org: string
  ) => Effect.Effect<
    typeof Label.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a single label
   */
  readonly "orgGetLabel": (
    org: string,
    id: string
  ) => Effect.Effect<
    typeof Label.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a label
   */
  readonly "orgDeleteLabel": (
    org: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a label
   */
  readonly "orgEditLabel": (
    org: string,
    id: string
  ) => Effect.Effect<
    typeof Label.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List the organization's blocked users
   */
  readonly "orgListBlockedUsers": (
    org: string,
    options?: typeof OrgListBlockedUsersParams.Encoded | undefined
  ) => Effect.Effect<typeof OrgListBlockedUsers200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * List an organization's members
   */
  readonly "orgListMembers": (
    org: string,
    options?: typeof OrgListMembersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListMembers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if a user is a member of an organization
   */
  readonly "orgIsMember": (
    org: string,
    username: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Remove a member from an organization
   */
  readonly "orgDeleteMember": (
    org: string,
    username: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List an organization's public members
   */
  readonly "orgListPublicMembers": (
    org: string,
    options?: typeof OrgListPublicMembersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListPublicMembers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if a user is a public member of an organization
   */
  readonly "orgIsPublicMember": (
    org: string,
    username: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Publicize a user's membership
   */
  readonly "orgPublicizeMember": (
    org: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Conceal a user's membership
   */
  readonly "orgConcealMember": (
    org: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get quota information for an organization
   */
  readonly "orgGetQuota": (
    org: string
  ) => Effect.Effect<
    typeof QuotaInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the artifacts affecting the organization's quota
   */
  readonly "orgListQuotaArtifacts": (
    org: string,
    options?: typeof OrgListQuotaArtifactsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedArtifactList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the attachments affecting the organization's quota
   */
  readonly "orgListQuotaAttachments": (
    org: string,
    options?: typeof OrgListQuotaAttachmentsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedAttachmentList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if the organization is over quota for a given subject
   */
  readonly "orgCheckQuota": (
    org: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List the packages affecting the organization's quota
   */
  readonly "orgListQuotaPackages": (
    org: string,
    options?: typeof OrgListQuotaPackagesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedPackageList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Rename an organization
   */
  readonly "renameOrg": (
    org: string,
    options: typeof RenameOrgOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List an organization's repos
   */
  readonly "orgListRepos": (
    org: string,
    options?: typeof OrgListReposParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListRepos200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a repository in an organization
   */
  readonly "createOrgRepo": (
    org: string
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List an organization's teams
   */
  readonly "orgListTeams": (
    org: string,
    options?: typeof OrgListTeamsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListTeams200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a team
   */
  readonly "orgCreateTeam": (
    org: string,
    options: typeof CreateTeamOption.Encoded
  ) => Effect.Effect<
    typeof Team.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Search for teams within an organization
   */
  readonly "teamSearch": (
    org: string,
    options?: typeof TeamSearchParams.Encoded | undefined
  ) => Effect.Effect<
    typeof TeamSearch200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unblock a user from the organization
   */
  readonly "orgUnblockUser": (
    org: string,
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Gets all packages of an owner
   */
  readonly "listPackages": (
    owner: string,
    options?: typeof ListPackagesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof ListPackages200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Link a package to a repository
   */
  readonly "linkPackage": (
    owner: string,
    type: string,
    name: string,
    repoName: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unlink a package from a repository
   */
  readonly "unlinkPackage": (
    owner: string,
    type: string,
    name: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Gets a package
   */
  readonly "getPackage": (
    owner: string,
    type: string,
    name: string,
    version: string
  ) => Effect.Effect<
    typeof Package.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a package
   */
  readonly "deletePackage": (
    owner: string,
    type: string,
    name: string,
    version: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Gets all files of a package
   */
  readonly "listPackageFiles": (
    owner: string,
    type: string,
    name: string,
    version: string
  ) => Effect.Effect<
    typeof ListPackageFiles200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Search for issues across the repositories that the user has access to
   */
  readonly "issueSearchIssues": (
    options?: typeof IssueSearchIssuesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueSearchIssues200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Migrate a remote git repository
   */
  readonly "repoMigrate": (
    options: typeof MigrateRepoOptions.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Search for repositories
   */
  readonly "repoSearch": (
    options?: typeof RepoSearchParams.Encoded | undefined
  ) => Effect.Effect<
    typeof SearchResults.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a repository
   */
  readonly "repoGet": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof Repository.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a repository
   */
  readonly "repoDelete": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a repository's properties. Only fields that are set will be changed.
   */
  readonly "repoEdit": (
    owner: string,
    repo: string,
    options: typeof EditRepoOption.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Search for repository's action jobs according filter conditions
   */
  readonly "repoSearchRunJobs": (
    owner: string,
    repo: string,
    options?: typeof RepoSearchRunJobsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoSearchRunJobs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Get a repository's actions runner registration token
   */
  readonly "repoGetRunnerRegistrationToken": (
    owner: string,
    repo: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * List an repo's actions secrets
   */
  readonly "repoListActionsSecrets": (
    owner: string,
    repo: string,
    options?: typeof RepoListActionsSecretsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListActionsSecrets200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create or Update a secret value in a repository
   */
  readonly "updateRepoSecret": (
    owner: string,
    repo: string,
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a secret in a repository
   */
  readonly "deleteRepoSecret": (
    owner: string,
    repo: string,
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's action tasks
   */
  readonly "ListActionTasks": (
    owner: string,
    repo: string,
    options?: typeof ListActionTasksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof ActionTaskResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get repo-level variables list
   */
  readonly "getRepoVariablesList": (
    owner: string,
    repo: string,
    options?: typeof GetRepoVariablesListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof GetRepoVariablesList200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a repo-level variable
   */
  readonly "getRepoVariable": (
    owner: string,
    repo: string,
    variablename: string
  ) => Effect.Effect<
    typeof ActionVariable.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a repo-level variable
   */
  readonly "updateRepoVariable": (
    owner: string,
    repo: string,
    variablename: string,
    options: typeof UpdateVariableOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a repo-level variable
   */
  readonly "createRepoVariable": (
    owner: string,
    repo: string,
    variablename: string,
    options: typeof CreateVariableOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a repo-level variable
   */
  readonly "deleteRepoVariable": (
    owner: string,
    repo: string,
    variablename: string
  ) => Effect.Effect<
    typeof ActionVariable.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Dispatches a workflow
   */
  readonly "DispatchWorkflow": (
    owner: string,
    repo: string,
    workflowname: string,
    options: typeof DispatchWorkflowOption.Encoded
  ) => Effect.Effect<
    typeof DispatchWorkflowRun.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's activity feeds
   */
  readonly "repoListActivityFeeds": (
    owner: string,
    repo: string,
    options?: typeof RepoListActivityFeedsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListActivityFeeds200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get an archive of a repository
   */
  readonly "repoGetArchive": (
    owner: string,
    repo: string,
    archive: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Return all users that have write access and can be assigned to issues
   */
  readonly "repoGetAssignees": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoGetAssignees200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update avatar
   */
  readonly "repoUpdateAvatar": (
    owner: string,
    repo: string,
    options: typeof UpdateRepoAvatarOption.Encoded
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete avatar
   */
  readonly "repoDeleteAvatar": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List branch protections for a repository
   */
  readonly "repoListBranchProtection": (
    owner: string,
    repo: string
  ) => Effect.Effect<typeof RepoListBranchProtection200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Create a branch protections for a repository
   */
  readonly "repoCreateBranchProtection": (
    owner: string,
    repo: string,
    options: typeof CreateBranchProtectionOption.Encoded
  ) => Effect.Effect<
    typeof BranchProtection.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get a specific branch protection for the repository
   */
  readonly "repoGetBranchProtection": (
    owner: string,
    repo: string,
    name: string
  ) => Effect.Effect<
    typeof BranchProtection.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a specific branch protection for the repository
   */
  readonly "repoDeleteBranchProtection": (
    owner: string,
    repo: string,
    name: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a branch protections for a repository. Only fields that are set will be changed
   */
  readonly "repoEditBranchProtection": (
    owner: string,
    repo: string,
    name: string,
    options: typeof EditBranchProtectionOption.Encoded
  ) => Effect.Effect<
    typeof BranchProtection.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List a repository's branches
   */
  readonly "repoListBranches": (
    owner: string,
    repo: string,
    options?: typeof RepoListBranchesParams.Encoded | undefined
  ) => Effect.Effect<typeof RepoListBranches200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Create a branch
   */
  readonly "repoCreateBranch": (
    owner: string,
    repo: string,
    options: typeof CreateBranchRepoOption.Encoded
  ) => Effect.Effect<
    typeof Branch.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Retrieve a specific branch from a repository, including its effective branch protection
   */
  readonly "repoGetBranch": (
    owner: string,
    repo: string,
    branch: string
  ) => Effect.Effect<
    typeof Branch.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a specific branch from a repository
   */
  readonly "repoDeleteBranch": (
    owner: string,
    repo: string,
    branch: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Update a branch
   */
  readonly "repoUpdateBranch": (
    owner: string,
    repo: string,
    branch: string,
    options: typeof UpdateBranchRepoOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List a repository's collaborators
   */
  readonly "repoListCollaborators": (
    owner: string,
    repo: string,
    options?: typeof RepoListCollaboratorsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListCollaborators200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * If the user is a collaborator, return 204. If the user is not a collaborator, return 404.
   */
  readonly "repoCheckCollaborator": (
    owner: string,
    repo: string,
    collaborator: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Add a collaborator to a repository
   */
  readonly "repoAddCollaborator": (
    owner: string,
    repo: string,
    collaborator: string,
    options: typeof AddCollaboratorOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete a collaborator from a repository
   */
  readonly "repoDeleteCollaborator": (
    owner: string,
    repo: string,
    collaborator: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get repository permissions for a user
   */
  readonly "repoGetRepoPermissions": (
    owner: string,
    repo: string,
    collaborator: string
  ) => Effect.Effect<
    typeof RepoCollaboratorPermission.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a list of all commits from a repository
   */
  readonly "repoGetAllCommits": (
    owner: string,
    repo: string,
    options?: typeof RepoGetAllCommitsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoGetAllCommits200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Get a commit's combined status, by branch/tag/commit reference
   */
  readonly "repoGetCombinedStatusByRef": (
    owner: string,
    repo: string,
    ref: string,
    options?: typeof RepoGetCombinedStatusByRefParams.Encoded | undefined
  ) => Effect.Effect<
    typeof CombinedStatus.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a commit's statuses, by branch/tag/commit reference
   */
  readonly "repoListStatusesByRef": (
    owner: string,
    repo: string,
    ref: string,
    options?: typeof RepoListStatusesByRefParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListStatusesByRef200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get the pull request of the commit
   */
  readonly "repoGetCommitPullRequest": (
    owner: string,
    repo: string,
    sha: string
  ) => Effect.Effect<
    typeof PullRequest.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get commit comparison information
   */
  readonly "repoCompareDiff": (
    owner: string,
    repo: string,
    basehead: string
  ) => Effect.Effect<
    typeof Compare.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Gets the metadata of all the entries of the root dir
   */
  readonly "repoGetContentsList": (
    owner: string,
    repo: string,
    options?: typeof RepoGetContentsListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoGetContentsList200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Modify multiple files in a repository
   */
  readonly "repoChangeFiles": (
    owner: string,
    repo: string,
    options: typeof ChangeFilesOptions.Encoded
  ) => Effect.Effect<
    typeof FilesResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir
   */
  readonly "repoGetContents": (
    owner: string,
    repo: string,
    filepath: string,
    options?: typeof RepoGetContentsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof ContentsResponse.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a file in a repository
   */
  readonly "repoUpdateFile": (
    owner: string,
    repo: string,
    filepath: string
  ) => Effect.Effect<
    typeof FileResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Create a file in a repository
   */
  readonly "repoCreateFile": (
    owner: string,
    repo: string,
    filepath: string,
    options: typeof CreateFileOptions.Encoded
  ) => Effect.Effect<
    typeof FileResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Delete a file in a repository
   */
  readonly "repoDeleteFile": (
    owner: string,
    repo: string,
    filepath: string,
    options: typeof DeleteFileOptions.Encoded
  ) => Effect.Effect<
    typeof FileDeleteResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Apply diff patch to repository
   */
  readonly "repoApplyDiffPatch": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof FileResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get the EditorConfig definitions of a file in a repository
   */
  readonly "repoGetEditorConfig": (
    owner: string,
    repo: string,
    filepath: string,
    options?: typeof RepoGetEditorConfigParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's flags
   */
  readonly "repoListFlags": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListFlags200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Replace all flags of a repository
   */
  readonly "repoReplaceAllFlags": (
    owner: string,
    repo: string,
    options: typeof ReplaceFlagsOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove all flags from a repository
   */
  readonly "repoDeleteAllFlags": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if a repository has a given flag
   */
  readonly "repoCheckFlag": (
    owner: string,
    repo: string,
    flag: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a flag to a repository
   */
  readonly "repoAddFlag": (
    owner: string,
    repo: string,
    flag: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a flag from a repository
   */
  readonly "repoDeleteFlag": (
    owner: string,
    repo: string,
    flag: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's forks
   */
  readonly "listForks": (
    owner: string,
    repo: string,
    options?: typeof ListForksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof ListForks200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Fork a repository
   */
  readonly "createFork": (
    owner: string,
    repo: string,
    options: typeof CreateForkOption.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Gets the blob of a repository.
   */
  readonly "GetBlob": (
    owner: string,
    repo: string,
    sha: string
  ) => Effect.Effect<
    typeof GitBlobResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a single commit from a repository
   */
  readonly "repoGetSingleCommit": (
    owner: string,
    repo: string,
    sha: string,
    options?: typeof RepoGetSingleCommitParams.Encoded | undefined
  ) => Effect.Effect<
    typeof Commit.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a commit's diff or patch
   */
  readonly "repoDownloadCommitDiffOrPatch": (
    owner: string,
    repo: string,
    sha: string,
    diffType: string
  ) => Effect.Effect<
    typeof RepoDownloadCommitDiffOrPatch200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a note corresponding to a single commit from a repository
   */
  readonly "repoGetNote": (
    owner: string,
    repo: string,
    sha: string,
    options?: typeof RepoGetNoteParams.Encoded | undefined
  ) => Effect.Effect<
    typeof Note.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Set a note corresponding to a single commit from a repository
   */
  readonly "repoSetNote": (
    owner: string,
    repo: string,
    sha: string,
    options: typeof NoteOptions.Encoded
  ) => Effect.Effect<
    typeof Note.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Removes a note corresponding to a single commit from a repository
   */
  readonly "repoRemoveNote": (
    owner: string,
    repo: string,
    sha: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get specified ref or filtered repository's refs
   */
  readonly "repoListAllGitRefs": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListAllGitRefs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get specified ref or filtered repository's refs
   */
  readonly "repoListGitRefs": (
    owner: string,
    repo: string,
    ref: string
  ) => Effect.Effect<
    typeof RepoListGitRefs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Gets the tag object of an annotated tag (not lightweight tags)
   */
  readonly "GetAnnotatedTag": (
    owner: string,
    repo: string,
    sha: string
  ) => Effect.Effect<
    typeof AnnotatedTag.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Gets the tree of a repository.
   */
  readonly "GetTree": (
    owner: string,
    repo: string,
    sha: string,
    options?: typeof GetTreeParams.Encoded | undefined
  ) => Effect.Effect<
    typeof GitTreeResponse.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the hooks in a repository
   */
  readonly "repoListHooks": (
    owner: string,
    repo: string,
    options?: typeof RepoListHooksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListHooks200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a hook
   */
  readonly "repoCreateHook": (
    owner: string,
    repo: string,
    options: typeof CreateHookOption.Encoded
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the Git hooks in a repository
   */
  readonly "repoListGitHooks": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListGitHooks200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a Git hook
   */
  readonly "repoGetGitHook": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof GitHook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a Git hook in a repository
   */
  readonly "repoDeleteGitHook": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a Git hook in a repository
   */
  readonly "repoEditGitHook": (
    owner: string,
    repo: string,
    id: string,
    options: typeof EditGitHookOption.Encoded
  ) => Effect.Effect<
    typeof GitHook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a hook
   */
  readonly "repoGetHook": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a hook in a repository
   */
  readonly "repoDeleteHook": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a hook in a repository
   */
  readonly "repoEditHook": (
    owner: string,
    repo: string,
    id: string,
    options: typeof EditHookOption.Encoded
  ) => Effect.Effect<
    typeof Hook.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Test a push webhook
   */
  readonly "repoTestHook": (
    owner: string,
    repo: string,
    id: string,
    options?: typeof RepoTestHookParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Returns the issue config for a repo
   */
  readonly "repoGetIssueConfig": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof IssueConfig.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Returns the validation information for a issue config
   */
  readonly "repoValidateIssueConfig": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof IssueConfigValidation.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get available issue templates for a repository
   */
  readonly "repoGetIssueTemplates": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoGetIssueTemplates200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's issues
   */
  readonly "issueListIssues": (
    owner: string,
    repo: string,
    options?: typeof IssueListIssuesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueListIssues200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create an issue. If using deadline only the date will be taken into account, and time of day ignored.
   */
  readonly "issueCreateIssue": (
    owner: string,
    repo: string,
    options: typeof CreateIssueOption.Encoded
  ) => Effect.Effect<
    typeof Issue.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List all comments in a repository
   */
  readonly "issueGetRepoComments": (
    owner: string,
    repo: string,
    options?: typeof IssueGetRepoCommentsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueGetRepoComments200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Get a comment
   */
  readonly "issueGetComment": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Comment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Delete a comment
   */
  readonly "issueDeleteComment": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Edit a comment
   */
  readonly "issueEditComment": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Comment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * List comment's attachments
   */
  readonly "issueListIssueCommentAttachments": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof IssueListIssueCommentAttachments200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Create a comment attachment
   */
  readonly "issueCreateIssueCommentAttachment": (
    owner: string,
    repo: string,
    id: string,
    options?: typeof IssueCreateIssueCommentAttachmentParams.Encoded | undefined
  ) => Effect.Effect<
    typeof Attachment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get a comment attachment
   */
  readonly "issueGetIssueCommentAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Delete a comment attachment
   */
  readonly "issueDeleteIssueCommentAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Edit a comment attachment
   */
  readonly "issueEditIssueCommentAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get a list of reactions from a comment of an issue
   */
  readonly "issueGetCommentReactions": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof IssueGetCommentReactions200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a reaction to a comment of an issue
   */
  readonly "issuePostCommentReaction": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Reaction.Type | typeof Reaction.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a reaction from a comment of an issue
   */
  readonly "issueDeleteCommentReaction": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repo's pinned issues
   */
  readonly "repoListPinnedIssues": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListPinnedIssues200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get an issue
   */
  readonly "issueGetIssue": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof Issue.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete an issue
   */
  readonly "issueDelete": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.
   */
  readonly "issueEditIssue": (
    owner: string,
    repo: string,
    index: string,
    options: typeof EditIssueOption.Encoded
  ) => Effect.Effect<
    typeof Issue.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * List issue's attachments
   */
  readonly "issueListIssueAttachments": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof IssueListIssueAttachments200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Create an issue attachment
   */
  readonly "issueCreateIssueAttachment": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueCreateIssueAttachmentParams.Encoded | undefined
  ) => Effect.Effect<
    typeof Attachment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get an issue attachment
   */
  readonly "issueGetIssueAttachment": (
    owner: string,
    repo: string,
    index: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Delete an issue attachment
   */
  readonly "issueDeleteIssueAttachment": (
    owner: string,
    repo: string,
    index: string,
    attachmentId: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Edit an issue attachment
   */
  readonly "issueEditIssueAttachment": (
    owner: string,
    repo: string,
    index: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List issues that are blocked by this issue
   */
  readonly "issueListBlocks": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueListBlocksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueListBlocks200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Block the issue given in the body by the issue in path
   */
  readonly "issueCreateIssueBlocking": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<typeof Issue.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Unblock the issue given in the body by the issue in path
   */
  readonly "issueRemoveIssueBlocking": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof Issue.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List all comments on an issue
   */
  readonly "issueGetComments": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueGetCommentsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueGetComments200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Add a comment to an issue
   */
  readonly "issueCreateComment": (
    owner: string,
    repo: string,
    index: string,
    options: typeof CreateIssueCommentOption.Encoded
  ) => Effect.Effect<
    typeof Comment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Delete a comment
   */
  readonly "issueDeleteCommentDeprecated": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Edit a comment
   */
  readonly "issueEditCommentDeprecated": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    typeof Comment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.
   */
  readonly "issueEditIssueDeadline": (
    owner: string,
    repo: string,
    index: string,
    options: typeof EditDeadlineOption.Encoded
  ) => Effect.Effect<
    typeof IssueDeadline.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List an issue's dependencies, i.e all issues that block this issue.
   */
  readonly "issueListIssueDependencies": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueListIssueDependenciesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueListIssueDependencies200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Make the issue in the url depend on the issue in the form.
   */
  readonly "issueCreateIssueDependencies": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof Issue.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Remove an issue dependency
   */
  readonly "issueRemoveIssueDependencies": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof Issue.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get an issue's labels
   */
  readonly "issueGetLabels": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof IssueGetLabels200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Replace an issue's labels
   */
  readonly "issueReplaceLabels": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof IssueReplaceLabels200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a label to an issue
   */
  readonly "issueAddLabel": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof IssueAddLabel200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove all labels from an issue
   */
  readonly "issueClearLabels": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a label from an issue
   */
  readonly "issueRemoveLabel": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Pin an Issue
   */
  readonly "pinIssue": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unpin an Issue
   */
  readonly "unpinIssue": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Moves the Pin to the given Position
   */
  readonly "moveIssuePin": (
    owner: string,
    repo: string,
    index: string,
    position: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a list reactions of an issue
   */
  readonly "issueGetIssueReactions": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueGetIssueReactionsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueGetIssueReactions200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a reaction to an issue
   */
  readonly "issuePostIssueReaction": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof Reaction.Type | typeof Reaction.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a reaction from an issue
   */
  readonly "issueDeleteIssueReaction": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete an issue's existing stopwatch.
   */
  readonly "issueDeleteStopWatch": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Start stopwatch on an issue.
   */
  readonly "issueStartStopWatch": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Stop an issue's existing stopwatch.
   */
  readonly "issueStopStopWatch": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get users who subscribed on an issue.
   */
  readonly "issueSubscriptions": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueSubscriptionsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueSubscriptions200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if user is subscribed to an issue
   */
  readonly "issueCheckSubscription": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof WatchInfo.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Subscribe user to issue
   */
  readonly "issueAddSubscription": (
    owner: string,
    repo: string,
    index: string,
    user: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unsubscribe user from issue
   */
  readonly "issueDeleteSubscription": (
    owner: string,
    repo: string,
    index: string,
    user: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List all comments and events on an issue
   */
  readonly "issueGetCommentsAndTimeline": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueGetCommentsAndTimelineParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueGetCommentsAndTimeline200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIInternalServerError", typeof APIInternalServerError.Type>
  >
  /**
   * List an issue's tracked times
   */
  readonly "issueTrackedTimes": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof IssueTrackedTimesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueTrackedTimes200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add tracked time to a issue
   */
  readonly "issueAddTime": (
    owner: string,
    repo: string,
    index: string,
    options: typeof AddTimeOption.Encoded
  ) => Effect.Effect<
    typeof TrackedTime.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Reset a tracked time of an issue
   */
  readonly "issueResetTime": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete specific tracked time
   */
  readonly "issueDeleteTime": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repository's keys
   */
  readonly "repoListKeys": (
    owner: string,
    repo: string,
    options?: typeof RepoListKeysParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListKeys200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a key to a repository
   */
  readonly "repoCreateKey": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof DeployKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a repository's key by id
   */
  readonly "repoGetKey": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof DeployKey.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a key from a repository
   */
  readonly "repoDeleteKey": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get all of a repository's labels
   */
  readonly "issueListLabels": (
    owner: string,
    repo: string,
    options?: typeof IssueListLabelsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueListLabels200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a label
   */
  readonly "issueCreateLabel": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof Label.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a single label
   */
  readonly "issueGetLabel": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Label.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a label
   */
  readonly "issueDeleteLabel": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a label
   */
  readonly "issueEditLabel": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Label.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get languages and number of bytes of code written
   */
  readonly "repoGetLanguages": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoGetLanguages200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a file or it's LFS object from a repository
   */
  readonly "repoGetRawFileOrLFS": (
    owner: string,
    repo: string,
    filepath: string,
    options?: typeof RepoGetRawFileOrLFSParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get all of a repository's opened milestones
   */
  readonly "issueGetMilestonesList": (
    owner: string,
    repo: string,
    options?: typeof IssueGetMilestonesListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof IssueGetMilestonesList200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a milestone
   */
  readonly "issueCreateMilestone": (
    owner: string,
    repo: string,
    options: typeof CreateMilestoneOption.Encoded
  ) => Effect.Effect<
    typeof Milestone.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a milestone
   */
  readonly "issueGetMilestone": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Milestone.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a milestone
   */
  readonly "issueDeleteMilestone": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a milestone
   */
  readonly "issueEditMilestone": (
    owner: string,
    repo: string,
    id: string,
    options: typeof EditMilestoneOption.Encoded
  ) => Effect.Effect<
    typeof Milestone.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Sync a mirrored repository
   */
  readonly "repoMirrorSync": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Returns if new Issue Pins are allowed
   */
  readonly "repoNewPinAllowed": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof NewIssuePinsAllowed.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List users's notification threads on a specific repo
   */
  readonly "notifyGetRepoList": (
    owner: string,
    repo: string,
    options?: typeof NotifyGetRepoListParams.Encoded | undefined
  ) => Effect.Effect<typeof NotifyGetRepoList200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Mark notification threads as read, pinned or unread on a specific repo
   */
  readonly "notifyReadRepoList": (
    owner: string,
    repo: string,
    options?: typeof NotifyReadRepoListParams.Encoded | undefined
  ) => Effect.Effect<typeof NotifyReadRepoList205.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * List a repo's pull requests
   */
  readonly "repoListPullRequests": (
    owner: string,
    repo: string,
    options?: typeof RepoListPullRequestsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListPullRequests200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Create a pull request
   */
  readonly "repoCreatePullRequest": (
    owner: string,
    repo: string,
    options: typeof CreatePullRequestOption.Encoded
  ) => Effect.Effect<
    typeof PullRequest.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List a repo's pinned pull requests
   */
  readonly "repoListPinnedPullRequests": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListPinnedPullRequests200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a pull request by base and head
   */
  readonly "repoGetPullRequestByBaseHead": (
    owner: string,
    repo: string,
    base: string,
    head: string
  ) => Effect.Effect<
    typeof PullRequest.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a pull request
   */
  readonly "repoGetPullRequest": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof PullRequest.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.
   */
  readonly "repoEditPullRequest": (
    owner: string,
    repo: string,
    index: string,
    options: typeof EditPullRequestOption.Encoded
  ) => Effect.Effect<
    typeof PullRequest.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a pull request diff or patch
   */
  readonly "repoDownloadPullDiffOrPatch": (
    owner: string,
    repo: string,
    index: string,
    diffType: string,
    options?: typeof RepoDownloadPullDiffOrPatchParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoDownloadPullDiffOrPatch200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get commits for a pull request
   */
  readonly "repoGetPullRequestCommits": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof RepoGetPullRequestCommitsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoGetPullRequestCommits200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get changed files for a pull request
   */
  readonly "repoGetPullRequestFiles": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof RepoGetPullRequestFilesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoGetPullRequestFiles200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if a pull request has been merged
   */
  readonly "repoPullRequestIsMerged": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Merge a pull request
   */
  readonly "repoMergePullRequest": (
    owner: string,
    repo: string,
    index: string,
    options: typeof MergePullRequestOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Cancel the scheduled auto merge for the given pull request
   */
  readonly "repoCancelScheduledAutoMerge": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * create review requests for a pull request
   */
  readonly "repoCreatePullReviewRequests": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    typeof RepoCreatePullReviewRequests201.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * cancel review requests for a pull request
   */
  readonly "repoDeletePullReviewRequests": (
    owner: string,
    repo: string,
    index: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List all reviews for a pull request
   */
  readonly "repoListPullReviews": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof RepoListPullReviewsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListPullReviews200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a review to an pull request
   */
  readonly "repoCreatePullReview": (
    owner: string,
    repo: string,
    index: string,
    options: typeof CreatePullReviewOptions.Encoded
  ) => Effect.Effect<
    typeof PullReview.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a specific review for a pull request
   */
  readonly "repoGetPullReview": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    typeof PullReview.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Submit a pending review to an pull request
   */
  readonly "repoSubmitPullReview": (
    owner: string,
    repo: string,
    index: string,
    id: string,
    options: typeof SubmitPullReviewOptions.Encoded
  ) => Effect.Effect<
    typeof PullReview.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete a specific review from a pull request
   */
  readonly "repoDeletePullReview": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a specific review for a pull request
   */
  readonly "repoGetPullReviewComments": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    typeof RepoGetPullReviewComments200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a new comment to a pull request review
   */
  readonly "repoCreatePullReviewComment": (
    owner: string,
    repo: string,
    index: string,
    id: string,
    options: typeof CreatePullReviewCommentOptions.Encoded
  ) => Effect.Effect<
    typeof PullReviewComment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a pull review comment
   */
  readonly "repoGetPullReviewComment": (
    owner: string,
    repo: string,
    index: string,
    id: string,
    comment: string
  ) => Effect.Effect<
    typeof PullReviewComment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a pull review comment
   */
  readonly "repoDeletePullReviewComment": (
    owner: string,
    repo: string,
    index: string,
    id: string,
    comment: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Dismiss a review for a pull request
   */
  readonly "repoDismissPullReview": (
    owner: string,
    repo: string,
    index: string,
    id: string,
    options: typeof DismissPullReviewOptions.Encoded
  ) => Effect.Effect<
    typeof PullReview.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Cancel to dismiss a review for a pull request
   */
  readonly "repoUnDismissPullReview": (
    owner: string,
    repo: string,
    index: string,
    id: string
  ) => Effect.Effect<
    typeof PullReview.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Merge PR's baseBranch into headBranch
   */
  readonly "repoUpdatePullRequest": (
    owner: string,
    repo: string,
    index: string,
    options?: typeof RepoUpdatePullRequestParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get all push mirrors of the repository
   */
  readonly "repoListPushMirrors": (
    owner: string,
    repo: string,
    options?: typeof RepoListPushMirrorsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListPushMirrors200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * add a push mirror to the repository
   */
  readonly "repoAddPushMirror": (
    owner: string,
    repo: string,
    options: typeof CreatePushMirrorOption.Encoded
  ) => Effect.Effect<
    typeof PushMirror.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Sync all push mirrored repository
   */
  readonly "repoPushMirrorSync": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get push mirror of the repository by remoteName
   */
  readonly "repoGetPushMirrorByRemoteName": (
    owner: string,
    repo: string,
    name: string
  ) => Effect.Effect<
    typeof PushMirror.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * deletes a push mirror from a repository by remoteName
   */
  readonly "repoDeletePushMirror": (
    owner: string,
    repo: string,
    name: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a file from a repository
   */
  readonly "repoGetRawFile": (
    owner: string,
    repo: string,
    filepath: string,
    options?: typeof RepoGetRawFileParams.Encoded | undefined
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repo's releases
   */
  readonly "repoListReleases": (
    owner: string,
    repo: string,
    options?: typeof RepoListReleasesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListReleases200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a release
   */
  readonly "repoCreateRelease": (
    owner: string,
    repo: string,
    options: typeof CreateReleaseOption.Encoded
  ) => Effect.Effect<
    typeof Release.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Gets the most recent non-prerelease, non-draft release of a repository, sorted by created_at
   */
  readonly "repoGetLatestRelease": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof Release.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a release by tag name
   */
  readonly "repoGetReleaseByTag": (
    owner: string,
    repo: string,
    tag: string
  ) => Effect.Effect<
    typeof Release.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a release by tag name
   */
  readonly "repoDeleteReleaseByTag": (
    owner: string,
    repo: string,
    tag: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a release
   */
  readonly "repoGetRelease": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof Release.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a release
   */
  readonly "repoDeleteRelease": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Update a release
   */
  readonly "repoEditRelease": (
    owner: string,
    repo: string,
    id: string,
    options: typeof EditReleaseOption.Encoded
  ) => Effect.Effect<
    typeof Release.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List release's attachments
   */
  readonly "repoListReleaseAttachments": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof RepoListReleaseAttachments200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a release attachment
   */
  readonly "repoCreateReleaseAttachment": (owner: string, repo: string, id: string, options: {
    readonly params?: typeof RepoCreateReleaseAttachmentParams.Encoded | undefined
    readonly payload: typeof RepoCreateReleaseAttachmentRequest.Encoded
  }) => Effect.Effect<
    typeof Attachment.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a release attachment
   */
  readonly "repoGetReleaseAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a release attachment
   */
  readonly "repoDeleteReleaseAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a release attachment
   */
  readonly "repoEditReleaseAttachment": (
    owner: string,
    repo: string,
    id: string,
    attachmentId: string
  ) => Effect.Effect<
    typeof Attachment.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Return all users that can be requested to review in this repo
   */
  readonly "repoGetReviewers": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoGetReviewers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get signing-key.gpg for given repository
   */
  readonly "repoSigningKey": (
    owner: string,
    repo: string
  ) => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * List a repo's stargazers
   */
  readonly "repoListStargazers": (
    owner: string,
    repo: string,
    options?: typeof RepoListStargazersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListStargazers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a commit's statuses
   */
  readonly "repoListStatuses": (
    owner: string,
    repo: string,
    sha: string,
    options?: typeof RepoListStatusesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListStatuses200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a commit status
   */
  readonly "repoCreateStatus": (
    owner: string,
    repo: string,
    sha: string,
    options: typeof CreateStatusOption.Encoded
  ) => Effect.Effect<
    typeof CommitStatus.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a repo's watchers
   */
  readonly "repoListSubscribers": (
    owner: string,
    repo: string,
    options?: typeof RepoListSubscribersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListSubscribers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if the current user is watching a repo
   */
  readonly "userCurrentCheckSubscription": (
    owner: string,
    repo: string
  ) => Effect.Effect<typeof WatchInfo.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Watch a repo
   */
  readonly "userCurrentPutSubscription": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof WatchInfo.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unwatch a repo
   */
  readonly "userCurrentDeleteSubscription": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List tag protections for a repository
   */
  readonly "repoListTagProtection": (
    owner: string,
    repo: string
  ) => Effect.Effect<typeof RepoListTagProtection200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Create a tag protections for a repository
   */
  readonly "repoCreateTagProtection": (
    owner: string,
    repo: string,
    options: typeof CreateTagProtectionOption.Encoded
  ) => Effect.Effect<
    typeof TagProtection.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get a specific tag protection for the repository
   */
  readonly "repoGetTagProtection": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    typeof TagProtection.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a specific tag protection for the repository
   */
  readonly "repoDeleteTagProtection": (
    owner: string,
    repo: string,
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a tag protections for a repository. Only fields that are set will be changed
   */
  readonly "repoEditTagProtection": (
    owner: string,
    repo: string,
    id: string,
    options: typeof EditTagProtectionOption.Encoded
  ) => Effect.Effect<
    typeof TagProtection.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List a repository's tags
   */
  readonly "repoListTags": (
    owner: string,
    repo: string,
    options?: typeof RepoListTagsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoListTags200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a new git tag in a repository
   */
  readonly "repoCreateTag": (
    owner: string,
    repo: string,
    options: typeof CreateTagOption.Encoded
  ) => Effect.Effect<
    typeof Tag.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get the tag of a repository by tag name
   */
  readonly "repoGetTag": (
    owner: string,
    repo: string,
    tag: string
  ) => Effect.Effect<
    typeof Tag.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a repository's tag by name
   */
  readonly "repoDeleteTag": (
    owner: string,
    repo: string,
    tag: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * List a repository's teams
   */
  readonly "repoListTeams": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof RepoListTeams200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if a team is assigned to a repository
   */
  readonly "repoCheckTeam": (
    owner: string,
    repo: string,
    team: string
  ) => Effect.Effect<
    typeof Team.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Add a team to a repository
   */
  readonly "repoAddTeam": (
    owner: string,
    repo: string,
    team: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete a team from a repository
   */
  readonly "repoDeleteTeam": (
    owner: string,
    repo: string,
    team: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List a repo's tracked times
   */
  readonly "repoTrackedTimes": (
    owner: string,
    repo: string,
    options?: typeof RepoTrackedTimesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoTrackedTimes200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a user's tracked times in a repo
   */
  readonly "userTrackedTimes": (
    owner: string,
    repo: string,
    user: string
  ) => Effect.Effect<
    typeof UserTrackedTimes200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get list of topics that a repository has
   */
  readonly "repoListTopics": (
    owner: string,
    repo: string,
    options?: typeof RepoListTopicsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof TopicName.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Replace list of topics for a repository
   */
  readonly "repoUpdateTopics": (
    owner: string,
    repo: string,
    options: typeof RepoTopicOptions.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIInvalidTopicsError", typeof APIInvalidTopicsError.Type>
  >
  /**
   * Add a topic to a repository
   */
  readonly "repoAddTopic": (
    owner: string,
    repo: string,
    topic: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIInvalidTopicsError", typeof APIInvalidTopicsError.Type>
  >
  /**
   * Delete a topic from a repository
   */
  readonly "repoDeleteTopic": (
    owner: string,
    repo: string,
    topic: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIInvalidTopicsError", typeof APIInvalidTopicsError.Type>
  >
  /**
   * Transfer a repo ownership
   */
  readonly "repoTransfer": (
    owner: string,
    repo: string,
    options: typeof TransferRepoOption.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Accept a repo transfer
   */
  readonly "acceptRepoTransfer": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Reject a repo transfer
   */
  readonly "rejectRepoTransfer": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a wiki page
   */
  readonly "repoCreateWikiPage": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    typeof WikiPage.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get a wiki page
   */
  readonly "repoGetWikiPage": (
    owner: string,
    repo: string,
    pageName: string
  ) => Effect.Effect<
    typeof WikiPage.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a wiki page
   */
  readonly "repoDeleteWikiPage": (
    owner: string,
    repo: string,
    pageName: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Edit a wiki page
   */
  readonly "repoEditWikiPage": (
    owner: string,
    repo: string,
    pageName: string
  ) => Effect.Effect<
    typeof WikiPage.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIRepoArchivedError", typeof APIRepoArchivedError.Type>
  >
  /**
   * Get all wiki pages
   */
  readonly "repoGetWikiPages": (
    owner: string,
    repo: string,
    options?: typeof RepoGetWikiPagesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof RepoGetWikiPages200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get revisions of a wiki page
   */
  readonly "repoGetWikiPageRevisions": (
    owner: string,
    repo: string,
    pageName: string,
    options?: typeof RepoGetWikiPageRevisionsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof WikiCommitList.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a repository using a template
   */
  readonly "generateRepo": (
    templateOwner: string,
    templateRepo: string,
    options: typeof GenerateRepoOption.Encoded
  ) => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a repository by id
   */
  readonly "repoGetByID": (
    id: string
  ) => Effect.Effect<
    typeof Repository.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get instance's global settings for api
   */
  readonly "getGeneralAPISettings": () => Effect.Effect<
    typeof GeneralAPISettings.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Get instance's global settings for Attachment
   */
  readonly "getGeneralAttachmentSettings": () => Effect.Effect<
    typeof GeneralAttachmentSettings.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Get instance's global settings for repositories
   */
  readonly "getGeneralRepositorySettings": () => Effect.Effect<
    typeof GeneralRepoSettings.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Get instance's global settings for ui
   */
  readonly "getGeneralUISettings": () => Effect.Effect<
    typeof GeneralUISettings.Type,
    HttpClientError.HttpClientError | ParseError
  >
  /**
   * Get default signing-key.gpg
   */
  readonly "getSigningKey": () => Effect.Effect<void, HttpClientError.HttpClientError | ParseError>
  /**
   * Get a team
   */
  readonly "orgGetTeam": (
    id: string
  ) => Effect.Effect<
    typeof Team.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a team
   */
  readonly "orgDeleteTeam": (
    id: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Edit a team
   */
  readonly "orgEditTeam": (
    id: string,
    options: typeof EditTeamOption.Encoded
  ) => Effect.Effect<
    typeof Team.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a team's activity feeds
   */
  readonly "orgListTeamActivityFeeds": (
    id: string,
    options?: typeof OrgListTeamActivityFeedsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListTeamActivityFeeds200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a team's members
   */
  readonly "orgListTeamMembers": (
    id: string,
    options?: typeof OrgListTeamMembersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListTeamMembers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a particular member of team
   */
  readonly "orgListTeamMember": (
    id: string,
    username: string
  ) => Effect.Effect<
    typeof User.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a team member
   */
  readonly "orgAddTeamMember": (
    id: string,
    username: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a team member
   */
  readonly "orgRemoveTeamMember": (
    id: string,
    username: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a team's repos
   */
  readonly "orgListTeamRepos": (
    id: string,
    options?: typeof OrgListTeamReposParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListTeamRepos200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a particular repo of team
   */
  readonly "orgListTeamRepo": (
    id: string,
    org: string,
    repo: string
  ) => Effect.Effect<
    typeof Repository.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Add a repository to a team
   */
  readonly "orgAddTeamRepository": (
    id: string,
    org: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * This does not delete the repository, it only removes the repository from the team.
   */
  readonly "orgRemoveTeamRepository": (
    id: string,
    org: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * search topics via keyword
   */
  readonly "topicSearch": (
    options: typeof TopicSearchParams.Encoded
  ) => Effect.Effect<
    typeof TopicSearch200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get the authenticated user
   */
  readonly "userGetCurrent": () => Effect.Effect<
    typeof User.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Search for user's action jobs according filter conditions
   */
  readonly "userSearchRunJobs": (
    options?: typeof UserSearchRunJobsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserSearchRunJobs200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Get an user's actions runner registration token
   */
  readonly "userGetRunnerRegistrationToken": () => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create or Update a secret value in a user scope
   */
  readonly "updateUserSecret": (
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a secret in a user scope
   */
  readonly "deleteUserSecret": (
    secretname: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get the user-level list of variables which is created by current doer
   */
  readonly "getUserVariablesList": (
    options?: typeof GetUserVariablesListParams.Encoded | undefined
  ) => Effect.Effect<
    typeof GetUserVariablesList200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a user-level variable which is created by current doer
   */
  readonly "getUserVariable": (
    variablename: string
  ) => Effect.Effect<
    typeof ActionVariable.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update a user-level variable which is created by current doer
   */
  readonly "updateUserVariable": (
    variablename: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create a user-level variable
   */
  readonly "createUserVariable": (
    variablename: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a user-level variable which is created by current doer
   */
  readonly "deleteUserVariable": (
    variablename: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the authenticated user's oauth2 applications
   */
  readonly "userGetOAuth2Applications": (
    options?: typeof UserGetOAuth2ApplicationsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserGetOAuth2Applications200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * creates a new OAuth2 application
   */
  readonly "userCreateOAuth2Application": () => Effect.Effect<
    typeof OAuth2Application.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * get an OAuth2 Application
   */
  readonly "userGetOAuth2Application": (
    id: string
  ) => Effect.Effect<
    typeof OAuth2Application.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * delete an OAuth2 Application
   */
  readonly "userDeleteOAuth2Application": (
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * update an OAuth2 Application, this includes regenerating the client secret
   */
  readonly "userUpdateOAuth2Application": (
    id: string
  ) => Effect.Effect<
    typeof OAuth2Application.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Update Avatar
   */
  readonly "userUpdateAvatar": () => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Delete Avatar
   */
  readonly "userDeleteAvatar": () => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Blocks a user from the doer.
   */
  readonly "userBlockUser": (
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List the authenticated user's email addresses
   */
  readonly "userListEmails": () => Effect.Effect<
    typeof UserListEmails200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Add email addresses
   */
  readonly "userAddEmail": (
    options: typeof CreateEmailOption.Encoded
  ) => Effect.Effect<
    typeof UserAddEmail201.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Delete email addresses
   */
  readonly "userDeleteEmail": (
    options: typeof DeleteEmailOption.Encoded
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the authenticated user's followers
   */
  readonly "userCurrentListFollowers": (
    options?: typeof UserCurrentListFollowersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListFollowers200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the users that the authenticated user is following
   */
  readonly "userCurrentListFollowing": (
    options?: typeof UserCurrentListFollowingParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListFollowing200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Check whether a user is followed by the authenticated user
   */
  readonly "userCurrentCheckFollowing": (
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Follow a user
   */
  readonly "userCurrentPutFollow": (
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unfollow a user
   */
  readonly "userCurrentDeleteFollow": (
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a Token to verify
   */
  readonly "getVerificationToken": () => Effect.Effect<
    typeof GetVerificationToken200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Verify a GPG key
   */
  readonly "userVerifyGPGKey": () => Effect.Effect<
    typeof GPGKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List the authenticated user's GPG keys
   */
  readonly "userCurrentListGPGKeys": (
    options?: typeof UserCurrentListGPGKeysParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListGPGKeys200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a GPG key
   */
  readonly "userCurrentPostGPGKey": (
    options: typeof CreateGPGKeyOption.Encoded
  ) => Effect.Effect<
    typeof GPGKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a GPG key
   */
  readonly "userCurrentGetGPGKey": (
    id: string
  ) => Effect.Effect<
    typeof GPGKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Remove a GPG key
   */
  readonly "userCurrentDeleteGPGKey": (
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the authenticated user's webhooks
   */
  readonly "userListHooks": (
    options?: typeof UserListHooksParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListHooks200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a hook
   */
  readonly "userCreateHook": () => Effect.Effect<
    typeof Hook.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Get a hook
   */
  readonly "userGetHook": (
    id: string
  ) => Effect.Effect<
    typeof Hook.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Delete a hook
   */
  readonly "userDeleteHook": (
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Update a hook
   */
  readonly "userEditHook": (
    id: string
  ) => Effect.Effect<
    typeof Hook.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the authenticated user's public keys
   */
  readonly "userCurrentListKeys": (
    options?: typeof UserCurrentListKeysParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListKeys200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Create a public key
   */
  readonly "userCurrentPostKey": () => Effect.Effect<
    typeof PublicKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get a public key
   */
  readonly "userCurrentGetKey": (
    id: string
  ) => Effect.Effect<
    typeof PublicKey.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Delete a public key
   */
  readonly "userCurrentDeleteKey": (
    id: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the authenticated user's blocked users
   */
  readonly "userListBlockedUsers": (
    options?: typeof UserListBlockedUsersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListBlockedUsers200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the current user's organizations
   */
  readonly "orgListCurrentUserOrgs": (
    options?: typeof OrgListCurrentUserOrgsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListCurrentUserOrgs200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get quota information for the authenticated user
   */
  readonly "userGetQuota": () => Effect.Effect<
    typeof QuotaInfo.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the artifacts affecting the authenticated user's quota
   */
  readonly "userListQuotaArtifacts": (
    options?: typeof UserListQuotaArtifactsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedArtifactList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the attachments affecting the authenticated user's quota
   */
  readonly "userListQuotaAttachments": (
    options?: typeof UserListQuotaAttachmentsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedAttachmentList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Check if the authenticated user is over quota for a given subject
   */
  readonly "userCheckQuota": () => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * List the packages affecting the authenticated user's quota
   */
  readonly "userListQuotaPackages": (
    options?: typeof UserListQuotaPackagesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof QuotaUsedPackageList.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the repos that the authenticated user owns
   */
  readonly "userCurrentListRepos": (
    options?: typeof UserCurrentListReposParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListRepos200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Create a repository
   */
  readonly "createCurrentUserRepo": () => Effect.Effect<
    typeof Repository.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Get user settings
   */
  readonly "getUserSettings": () => Effect.Effect<
    typeof UserSettings.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Update user settings
   */
  readonly "updateUserSettings": (
    options: typeof UserSettingsOptions.Encoded
  ) => Effect.Effect<
    typeof UserSettings.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * The repos that the authenticated user has starred
   */
  readonly "userCurrentListStarred": (
    options?: typeof UserCurrentListStarredParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListStarred200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Whether the authenticated is starring the repo
   */
  readonly "userCurrentCheckStarring": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Star the given repo
   */
  readonly "userCurrentPutStar": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Unstar the given repo
   */
  readonly "userCurrentDeleteStar": (
    owner: string,
    repo: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get list of all existing stopwatches
   */
  readonly "userGetStopWatches": (
    options?: typeof UserGetStopWatchesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserGetStopWatches200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List repositories watched by the authenticated user
   */
  readonly "userCurrentListSubscriptions": (
    options?: typeof UserCurrentListSubscriptionsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentListSubscriptions200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List all the teams a user belongs to
   */
  readonly "userListTeams": (
    options?: typeof UserListTeamsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListTeams200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * List the current user's tracked times
   */
  readonly "userCurrentTrackedTimes": (
    options?: typeof UserCurrentTrackedTimesParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserCurrentTrackedTimes200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
  >
  /**
   * Unblocks a user from the doer.
   */
  readonly "userUnblockUser": (
    username: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIUnauthorizedError", typeof APIUnauthorizedError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIValidationError", typeof APIValidationError.Type>
  >
  /**
   * Search for users
   */
  readonly "userSearch": (
    options?: typeof UserSearchParams.Encoded | undefined
  ) => Effect.Effect<typeof UserSearch200.Type, HttpClientError.HttpClientError | ParseError>
  /**
   * Get a user
   */
  readonly "userGet": (
    username: string
  ) => Effect.Effect<
    typeof User.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a user's activity feeds
   */
  readonly "userListActivityFeeds": (
    username: string,
    options?: typeof UserListActivityFeedsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListActivityFeeds200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the given user's followers
   */
  readonly "userListFollowers": (
    username: string,
    options?: typeof UserListFollowersParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListFollowers200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the users that the given user is following
   */
  readonly "userListFollowing": (
    username: string,
    options?: typeof UserListFollowingParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListFollowing200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Check if one user is following another user
   */
  readonly "userCheckFollowing": (
    username: string,
    target: string
  ) => Effect.Effect<
    void,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the given user's GPG keys
   */
  readonly "userListGPGKeys": (
    username: string,
    options?: typeof UserListGPGKeysParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListGPGKeys200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get a user's heatmap
   */
  readonly "userGetHeatmapData": (
    username: string
  ) => Effect.Effect<
    typeof UserGetHeatmapData200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the given user's public keys
   */
  readonly "userListKeys": (
    username: string,
    options?: typeof UserListKeysParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListKeys200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List a user's organizations
   */
  readonly "orgListUserOrgs": (
    username: string,
    options?: typeof OrgListUserOrgsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof OrgListUserOrgs200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Get user permissions in organization
   */
  readonly "orgGetUserPermissions": (
    username: string,
    org: string
  ) => Effect.Effect<
    typeof OrganizationPermissions.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the repos owned by the given user
   */
  readonly "userListRepos": (
    username: string,
    options?: typeof UserListReposParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListRepos200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * The repos that the given user has starred
   */
  readonly "userListStarred": (
    username: string,
    options?: typeof UserListStarredParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListStarred200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the repositories watched by a user
   */
  readonly "userListSubscriptions": (
    username: string,
    options?: typeof UserListSubscriptionsParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserListSubscriptions200.Type,
    HttpClientError.HttpClientError | ParseError | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * List the authenticated user's access tokens
   */
  readonly "userGetTokens": (
    username: string,
    options?: typeof UserGetTokensParams.Encoded | undefined
  ) => Effect.Effect<
    typeof UserGetTokens200.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * Create an access token
   */
  readonly "userCreateToken": (
    username: string,
    options: typeof CreateAccessTokenOption.Encoded
  ) => Effect.Effect<
    typeof AccessToken.Type,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIError", typeof APIError.Type>
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
  >
  /**
   * delete an access token
   */
  readonly "userDeleteAccessToken": (
    username: string,
    token: string
  ) => Effect.Effect<
    void,
    | HttpClientError.HttpClientError
    | ParseError
    | ClientError<"APIForbiddenError", typeof APIForbiddenError.Type>
    | ClientError<"APINotFound", typeof APINotFound.Type>
    | ClientError<"APIError", typeof APIError.Type>
  >
  /**
   * Returns the version of the running application
   */
  readonly "getVersion": () => Effect.Effect<typeof ServerVersion.Type, HttpClientError.HttpClientError | ParseError>
}

export interface ClientError<Tag extends string, E> {
  readonly _tag: Tag
  readonly request: HttpClientRequest.HttpClientRequest
  readonly response: HttpClientResponse.HttpClientResponse
  readonly cause: E
}

class ClientErrorImpl extends Data.Error<{
  _tag: string
  cause: any
  request: HttpClientRequest.HttpClientRequest
  response: HttpClientResponse.HttpClientResponse
}> {
}

export const ClientError = <Tag extends string, E>(
  tag: Tag,
  cause: E,
  response: HttpClientResponse.HttpClientResponse
): ClientError<Tag, E> =>
  new ClientErrorImpl({
    _tag: tag,
    cause,
    response,
    request: response.request
  }) as any
