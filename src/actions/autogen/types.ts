import { z } from "zod";
import type { ActionFunctionInput } from "../execution.js";

export enum ProviderName {
  GENERIC = "generic",
  PERPLEXITY = "perplexity",
  ASANA = "asana",
  SLACK = "slack",
  SLACKUSER = "slackUser",
  MATH = "math",
  CONFLUENCE = "confluence",
  CONFLUENCEDATACENTER = "confluenceDataCenter",
  JIRA = "jira",
  JIRAORG = "jiraOrg",
  JIRADATACENTER = "jiraDataCenter",
  GOOGLEMAPS = "googlemaps",
  BING = "bing",
  ZENDESK = "zendesk",
  LINKEDIN = "linkedin",
  X = "x",
  MONGO = "mongo",
  SNOWFLAKE = "snowflake",
  OPENSTREETMAP = "openstreetmap",
  NWS = "nws",
  FIRECRAWL = "firecrawl",
  RESEND = "resend",
  GOOGLEOAUTH = "googleOauth",
  GOOGLEMAIL = "googlemail",
  GOOGLESEARCH = "googleSearch",
  OKTAORG = "oktaOrg",
  FINNHUB = "finnhub",
  LOOKER = "looker",
  SALESFORCE = "salesforce",
  MICROSOFT = "microsoft",
  GITHUB = "github",
  NOTION = "notion",
  GITLAB = "gitlab",
  LINEAR = "linear",
  HUBSPOT = "hubspot",
  SMARTSHEET = "smartsheet",
  SERVICENOW = "servicenow",
  BOXUSER = "boxUser",
}

export enum ActionName {
  FILLTEMPLATE = "fillTemplate",
  PERPLEXITYDEEPRESEARCH = "perplexityDeepResearch",
  COMMENTTASK = "commentTask",
  LISTASANATASKSBYPROJECT = "listAsanaTasksByProject",
  CREATETASK = "createTask",
  UPDATETASK = "updateTask",
  SEARCHTASKS = "searchTasks",
  GETTASKSDETAILS = "getTasksDetails",
  SENDDMFROMBOT = "sendDmFromBot",
  CREATECHANNEL = "createChannel",
  SENDMESSAGE = "sendMessage",
  GETCHANNELMESSAGES = "getChannelMessages",
  GETCHANNELMEMBERS = "getChannelMembers",
  SEARCHSLACK = "searchSlack",
  SEARCHSLACKRTS = "searchSlackRTS",
  ADD = "add",
  OVERWRITEPAGE = "overwritePage",
  FETCHPAGECONTENT = "fetchPageContent",
  UPDATEPAGEFRAGMENTS = "updatePageFragments",
  COPYPAGE = "copyPage",
  CREATEPAGE = "createPage",
  ASSIGNJIRATICKET = "assignJiraTicket",
  PUBLICCOMMENTONSERVICEDESKREQUEST = "publicCommentOnServiceDeskRequest",
  COMMENTJIRATICKET = "commentJiraTicket",
  COMMENTJIRATICKETWITHMENTIONS = "commentJiraTicketWithMentions",
  CREATEJIRATICKET = "createJiraTicket",
  CREATESERVICEDESKREQUEST = "createServiceDeskRequest",
  GETJIRATICKETDETAILS = "getJiraTicketDetails",
  GETJIRATICKETHISTORY = "getJiraTicketHistory",
  MOVEJIRATICKETTOPROJECT = "moveJiraTicketToProject",
  UPDATEJIRATICKETDETAILS = "updateJiraTicketDetails",
  UPDATEJIRATICKETSTATUS = "updateJiraTicketStatus",
  GETJIRAISSUESBYQUERY = "getJiraIssuesByQuery",
  LINKJIRAISSUES = "linkJiraIssues",
  LINKANDASSIGNJIRAISSUES = "linkAndAssignJiraIssues",
  VALIDATEADDRESS = "validateAddress",
  NEARBYSEARCHRESTAURANTS = "nearbysearchRestaurants",
  GETTOPNSEARCHRESULTURLS = "getTopNSearchResultUrls",
  CREATEZENDESKTICKET = "createZendeskTicket",
  LISTZENDESKTICKETS = "listZendeskTickets",
  GETTICKETDETAILS = "getTicketDetails",
  UPDATETICKETSTATUS = "updateTicketStatus",
  ADDCOMMENTTOTICKET = "addCommentToTicket",
  ASSIGNTICKET = "assignTicket",
  SEARCHZENDESKBYQUERY = "searchZendeskByQuery",
  SEARCHZENDESKTICKETSBYQUERY = "searchZendeskTicketsByQuery",
  CREATESHARELINKEDINPOSTURL = "createShareLinkedinPostUrl",
  CREATESHAREXPOSTURL = "createShareXPostUrl",
  INSERTMONGODOC = "insertMongoDoc",
  GETROWBYFIELDVALUE = "getRowByFieldValue",
  RUNSNOWFLAKEQUERY = "runSnowflakeQuery",
  GETLATITUDELONGITUDEFROMLOCATION = "getLatitudeLongitudeFromLocation",
  GETFORECASTFORLOCATION = "getForecastForLocation",
  DEEPRESEARCH = "deepResearch",
  SCRAPEURL = "scrapeUrl",
  SEARCHANDSCRAPE = "searchAndScrape",
  SCRAPETWEETDATAWITHNITTER = "scrapeTweetDataWithNitter",
  SENDEMAIL = "sendEmail",
  SENDEMAILHTML = "sendEmailHtml",
  CREATENEWGOOGLEDOC = "createNewGoogleDoc",
  ADDTEXTTOTOPOFDOC = "addTextToTopOfDoc",
  UPDATEDOC = "updateDoc",
  SCHEDULECALENDARMEETING = "scheduleCalendarMeeting",
  LISTCALENDARS = "listCalendars",
  LISTCALENDAREVENTS = "listCalendarEvents",
  UPDATECALENDAREVENT = "updateCalendarEvent",
  EDITAGOOGLECALENDAREVENT = "editAGoogleCalendarEvent",
  DELETECALENDAREVENT = "deleteCalendarEvent",
  CREATESPREADSHEET = "createSpreadsheet",
  GETSPREADSHEETMETADATA = "getSpreadsheetMetadata",
  UPDATESPREADSHEET = "updateSpreadsheet",
  APPENDROWSTOSPREADSHEET = "appendRowsToSpreadsheet",
  DELETEROWFROMSPREADSHEET = "deleteRowFromSpreadsheet",
  UPDATEROWSINSPREADSHEET = "updateRowsInSpreadsheet",
  CREATEPRESENTATION = "createPresentation",
  UPDATEPRESENTATION = "updatePresentation",
  GETPRESENTATION = "getPresentation",
  SEARCHDRIVEBYKEYWORDS = "searchDriveByKeywords",
  SEARCHDRIVEBYQUERY = "searchDriveByQuery",
  SEARCHDRIVEBYKEYWORDSANDGETFILECONTENT = "searchDriveByKeywordsAndGetFileContent",
  SEARCHDRIVEBYQUERYANDGETFILECONTENT = "searchDriveByQueryAndGetFileContent",
  GETDRIVEFILECONTENTBYID = "getDriveFileContentById",
  LISTGROUPS = "listGroups",
  GETGROUP = "getGroup",
  LISTGROUPMEMBERS = "listGroupMembers",
  HASGROUPMEMBER = "hasGroupMember",
  ADDGROUPMEMBER = "addGroupMember",
  DELETEGROUPMEMBER = "deleteGroupMember",
  QUERYGOOGLEBIGQUERY = "queryGoogleBigQuery",
  SEARCHGMAILMESSAGES = "searchGmailMessages",
  LISTGMAILTHREADS = "listGmailThreads",
  SENDGMAIL = "sendGmail",
  REPLYTOGMAIL = "replyToGmail",
  CUSTOMSEARCH = "customSearch",
  GETOKTAUSERBYNAME = "getOktaUserByName",
  SYMBOLLOOKUP = "symbolLookup",
  GETBASICFINANCIALS = "getBasicFinancials",
  ENABLEUSERBYEMAIL = "enableUserByEmail",
  UPDATERECORD = "updateRecord",
  CREATERECORD = "createRecord",
  CREATECASE = "createCase",
  GENERATESALESREPORT = "generateSalesReport",
  SEARCHALLSALESFORCERECORDS = "searchAllSalesforceRecords",
  LISTREPORTS = "listReports",
  EXECUTEREPORT = "executeReport",
  SEARCHSALESFORCERECORDS = "searchSalesforceRecords",
  GETSALESFORCERECORDSBYQUERY = "getSalesforceRecordsByQuery",
  GETRECORD = "getRecord",
  GETREPORTMETADATA = "getReportMetadata",
  CREATEDOCUMENT = "createDocument",
  UPDATEDOCUMENT = "updateDocument",
  MESSAGETEAMSCHAT = "messageTeamsChat",
  MESSAGETEAMSCHANNEL = "messageTeamsChannel",
  GETDOCUMENT = "getDocument",
  GETSHAREPOINTITEM = "getSharepointItem",
  LISTSHAREPOINTFOLDER = "listSharepointFolder",
  READSHAREPOINTCONTENT = "readSharepointContent",
  SEARCHSHAREPOINT = "searchSharepoint",
  CREATEORUPDATEFILE = "createOrUpdateFile",
  CREATEBRANCH = "createBranch",
  CREATEPULLREQUEST = "createPullRequest",
  LISTPULLREQUESTS = "listPullRequests",
  GETPULLREQUESTDETAILS = "getPullRequestDetails",
  GETFILECONTENT = "getFileContent",
  LISTDIRECTORY = "listDirectory",
  SEARCHORGANIZATION = "searchOrganization",
  GETBRANCH = "getBranch",
  LISTCOMMITS = "listCommits",
  SEARCHBYTITLE = "searchByTitle",
  SEARCHGROUP = "searchGroup",
  GETMERGEREQUEST = "getMergeRequest",
  GETISSUES = "getIssues",
  GETISSUEDETAILS = "getIssueDetails",
  GETPROJECTS = "getProjects",
  GETPROJECTDETAILS = "getProjectDetails",
  GETTEAMDETAILS = "getTeamDetails",
  GETTEAMS = "getTeams",
  CREATEISSUE = "createIssue",
  GETCONTACTS = "getContacts",
  GETCONTACTDETAILS = "getContactDetails",
  GETCOMPANIES = "getCompanies",
  GETCOMPANYDETAILS = "getCompanyDetails",
  GETDEALS = "getDeals",
  GETDEALDETAILS = "getDealDetails",
  GETTICKETS = "getTickets",
  LISTSHEETS = "listSheets",
  GETSHEETROWS = "getSheetRows",
  ADDROWTOSHEET = "addRowToSheet",
  UPDATEROW = "updateRow",
  GETRECORDSBYQUERY = "getRecordsByQuery",
  GETINCIDENTS = "getIncidents",
  GETCHANGEREQUESTS = "getChangeRequests",
  GETSCTASKS = "getSCTasks",
  GETVIPTICKETS = "getVIPTickets",
}

export type ActionFunction<P, A, O> = (input: ActionFunctionInput<P, A>) => Promise<O>;

export const AuthParamsSchema = z.object({
  authToken: z.string().optional(),
  baseUrl: z.string().optional(),
  apiKey: z.string().optional(),
  username: z.string().optional(),
  userAgent: z.string().optional(),
  emailFrom: z.string().optional(),
  emailReplyTo: z.string().optional(),
  emailBcc: z.string().optional(),
  cloudId: z.string().optional(),
  subdomain: z.string().optional(),
  password: z.string().optional(),
  awsAccessKeyId: z.string().optional(),
  awsSecretAccessKey: z.string().optional(),
  clientId: z.string().optional(),
  clientSecret: z.string().optional(),
  tenantId: z.string().optional(),
  refreshToken: z.string().optional(),
  redirectUri: z.string().optional(),
  userEmail: z.string().optional(),
});

export type AuthParamsType = z.infer<typeof AuthParamsSchema>;

export const ActionTagSchema = z.enum(["read", "write"]);

export type ActionTag = z.infer<typeof ActionTagSchema>;

export const ACTION_TAGS = ["read", "write"] as const;
export const ParameterTagSchema = z.enum(["recommend-predefined", "recommend-enum"]);

export type ParameterTag = z.infer<typeof ParameterTagSchema>;

export const PARAMETER_TAGS = ["recommend-predefined", "recommend-enum"] as const;
export const genericFillTemplateParamsSchema = z.object({
  template: z.string().describe("The template string to be processed and returned"),
});

export type genericFillTemplateParamsType = z.infer<typeof genericFillTemplateParamsSchema>;

export const genericFillTemplateOutputSchema = z.object({
  result: z.string().describe("The template string returned filled in"),
});

export type genericFillTemplateOutputType = z.infer<typeof genericFillTemplateOutputSchema>;
export type genericFillTemplateFunction = ActionFunction<
  genericFillTemplateParamsType,
  AuthParamsType,
  genericFillTemplateOutputType
>;

export const perplexityPerplexityDeepResearchParamsSchema = z.object({
  query: z.string().describe("The research query/question"),
  reasoningEffort: z
    .string()
    .describe('Optional reasoning effort level ("low", "medium", "high"). Defaults to "medium".')
    .optional(),
});

export type perplexityPerplexityDeepResearchParamsType = z.infer<typeof perplexityPerplexityDeepResearchParamsSchema>;

export const perplexityPerplexityDeepResearchOutputSchema = z.object({
  error: z.string().describe("Error if comment was unsuccessful").optional(),
  success: z.boolean().describe("Whether comment was successfully made"),
  result: z
    .object({
      content: z.string().describe("The main research response/analysis").optional(),
      sources: z
        .array(z.object({ title: z.string().optional(), url: z.string().optional() }))
        .describe("Array of source citations")
        .optional(),
    })
    .describe("The main research response/analysis object")
    .optional(),
});

export type perplexityPerplexityDeepResearchOutputType = z.infer<typeof perplexityPerplexityDeepResearchOutputSchema>;
export type perplexityPerplexityDeepResearchFunction = ActionFunction<
  perplexityPerplexityDeepResearchParamsType,
  AuthParamsType,
  perplexityPerplexityDeepResearchOutputType
>;

export const asanaCommentTaskParamsSchema = z.object({
  taskId: z.string().describe("Task gid the comment should be added to"),
  commentText: z.string().describe("The comment text to be added"),
  isPinned: z.boolean().describe("Whether the comment should be pinned").optional(),
});

export type asanaCommentTaskParamsType = z.infer<typeof asanaCommentTaskParamsSchema>;

export const asanaCommentTaskOutputSchema = z.object({
  error: z.string().describe("Error if comment was unsuccessful").optional(),
  success: z.boolean().describe("Whether comment was successfully made"),
  commentUrl: z.string().describe("The url to the created comment").optional(),
});

export type asanaCommentTaskOutputType = z.infer<typeof asanaCommentTaskOutputSchema>;
export type asanaCommentTaskFunction = ActionFunction<
  asanaCommentTaskParamsType,
  AuthParamsType,
  asanaCommentTaskOutputType
>;

export const asanaListAsanaTasksByProjectParamsSchema = z.object({
  projectId: z.string().describe("Project gid the tasks belong to"),
});

export type asanaListAsanaTasksByProjectParamsType = z.infer<typeof asanaListAsanaTasksByProjectParamsSchema>;

export const asanaListAsanaTasksByProjectOutputSchema = z.object({
  error: z.string().describe("Error if task retrieval was unsuccessful").optional(),
  success: z.boolean().describe("Whether task retrieval was successful"),
  tasks: z
    .array(
      z
        .object({
          task: z.object({
            name: z.string().optional(),
            resource_type: z.string().optional(),
            completed: z.boolean().optional(),
            modified_at: z.string().optional(),
            notes: z.string().optional(),
            custom_fields: z
              .array(
                z.object({
                  gid: z.string().optional(),
                  name: z.string().optional(),
                  display_value: z.string().nullable().optional(),
                }),
              )
              .nullable()
              .optional(),
            num_subtasks: z.coerce.number().optional(),
          }),
          subtasks: z
            .array(
              z.object({
                name: z.string().optional(),
                resource_type: z.string().optional(),
                completed: z.boolean().optional(),
                modified_at: z.string().optional(),
                notes: z.string().optional(),
                assignee: z.string().optional(),
                custom_fields: z
                  .array(
                    z.object({
                      gid: z.string().optional(),
                      name: z.string().optional(),
                      display_value: z.string().nullable().optional(),
                    }),
                  )
                  .nullable()
                  .optional(),
                num_subtasks: z.coerce.number().optional(),
              }),
            )
            .nullable()
            .optional(),
          taskStories: z
            .array(
              z.object({
                gid: z.string().optional(),
                created_at: z.string().optional(),
                text: z.string().optional(),
                resource_type: z.string().optional(),
                created_by: z
                  .object({
                    gid: z.string().optional(),
                    name: z.string().optional(),
                    resource_type: z.string().optional(),
                  })
                  .optional(),
              }),
            )
            .nullable()
            .optional(),
        })
        .describe("A task in the project"),
    )
    .describe("The list of tasks in the project")
    .optional(),
});

export type asanaListAsanaTasksByProjectOutputType = z.infer<typeof asanaListAsanaTasksByProjectOutputSchema>;
export type asanaListAsanaTasksByProjectFunction = ActionFunction<
  asanaListAsanaTasksByProjectParamsType,
  AuthParamsType,
  asanaListAsanaTasksByProjectOutputType
>;

export const asanaCreateTaskParamsSchema = z.object({
  projectId: z.string().describe("Project gid the task belongs to"),
  name: z.string().describe("The name of the new task"),
  approvalStatus: z.string().describe("Status of task (pending, approved, ...)").optional(),
  description: z.string().describe("The description for the new task").optional(),
  dueAt: z.string().describe("ISO 8601 date string in UTC for due date of task").optional(),
  assignee: z.string().describe("The assignee gid or email for the new task").optional(),
  taskTemplate: z.string().describe("The template to use, takes id or name").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the create task request")
    .optional(),
});

export type asanaCreateTaskParamsType = z.infer<typeof asanaCreateTaskParamsSchema>;

export const asanaCreateTaskOutputSchema = z.object({
  error: z.string().describe("Error if task creation was unsuccessful").optional(),
  success: z.boolean().describe("Whether task creation was successful"),
  taskUrl: z.string().describe("The url to the created Asana task").optional(),
});

export type asanaCreateTaskOutputType = z.infer<typeof asanaCreateTaskOutputSchema>;
export type asanaCreateTaskFunction = ActionFunction<
  asanaCreateTaskParamsType,
  AuthParamsType,
  asanaCreateTaskOutputType
>;

export const asanaUpdateTaskParamsSchema = z.object({
  taskId: z.string().describe("Task gid of the task to update"),
  name: z.string().describe("The name of the task").optional(),
  approvalStatus: z.string().describe("Status of task (pending, approved, ...)").optional(),
  description: z.string().describe("The updated description").optional(),
  dueAt: z.string().describe("ISO 8601 date string in UTC for due date of task").optional(),
  assignee: z.string().describe("The assignee gid or email for the task").optional(),
  completed: z.boolean().describe("Whether the task should be marked as completed").optional(),
  customFields: z.object({}).catchall(z.any()).describe("Custom fields to be updated").optional(),
});

export type asanaUpdateTaskParamsType = z.infer<typeof asanaUpdateTaskParamsSchema>;

export const asanaUpdateTaskOutputSchema = z.object({
  error: z.string().describe("Error if task update was unsuccessful").optional(),
  success: z.boolean().describe("Whether task update was successful"),
  taskUrl: z.string().describe("The url to the updated Asana task").optional(),
});

export type asanaUpdateTaskOutputType = z.infer<typeof asanaUpdateTaskOutputSchema>;
export type asanaUpdateTaskFunction = ActionFunction<
  asanaUpdateTaskParamsType,
  AuthParamsType,
  asanaUpdateTaskOutputType
>;

export const asanaSearchTasksParamsSchema = z.object({ query: z.string().describe("Search query") });

export type asanaSearchTasksParamsType = z.infer<typeof asanaSearchTasksParamsSchema>;

export const asanaSearchTasksOutputSchema = z.object({
  error: z.string().describe("Error if search was unsuccessful").optional(),
  success: z.boolean().describe("Whether search was successful"),
  results: z
    .array(
      z
        .object({ id: z.string(), name: z.string(), resourceType: z.string().optional(), workspaceId: z.string() })
        .describe("List of tasks that match search query"),
    )
    .describe("The list of tasks that match search query")
    .optional(),
});

export type asanaSearchTasksOutputType = z.infer<typeof asanaSearchTasksOutputSchema>;
export type asanaSearchTasksFunction = ActionFunction<
  asanaSearchTasksParamsType,
  AuthParamsType,
  asanaSearchTasksOutputType
>;

export const asanaGetTasksDetailsParamsSchema = z.object({
  taskIds: z.array(z.string()).describe("The list of task ids to get details for"),
});

export type asanaGetTasksDetailsParamsType = z.infer<typeof asanaGetTasksDetailsParamsSchema>;

export const asanaGetTasksDetailsOutputSchema = z.object({
  errors: z.array(z.string()).describe("Errors if search was unsuccessful").optional(),
  success: z.boolean().describe("Whether search was successful"),
  results: z
    .array(
      z
        .object({
          id: z.string(),
          name: z.string(),
          approval_status: z.string(),
          completed: z.boolean(),
          created_at: z.string(),
          due_at: z.string().nullable().optional(),
          assignee_name: z.string(),
          notes: z.string(),
          comments: z.array(z.object({ text: z.string(), created_at: z.string(), creator_name: z.string() })),
        })
        .describe("List of tasks that match search query"),
    )
    .describe("The list of tasks that match search query")
    .optional(),
});

export type asanaGetTasksDetailsOutputType = z.infer<typeof asanaGetTasksDetailsOutputSchema>;
export type asanaGetTasksDetailsFunction = ActionFunction<
  asanaGetTasksDetailsParamsType,
  AuthParamsType,
  asanaGetTasksDetailsOutputType
>;

export const slackSendDmFromBotParamsSchema = z.object({
  email: z.string().describe("The email of the user to send the DM to"),
  message: z
    .string()
    .describe(
      "The message content to send in the direct message, in Slack mrkdwn: *bold*, _italic_, `code`, <https://example.com|link>. This is not Markdown: **bold** and # headings do not render as intended.",
    ),
});

export type slackSendDmFromBotParamsType = z.infer<typeof slackSendDmFromBotParamsSchema>;

export const slackSendDmFromBotOutputSchema = z.object({
  success: z.boolean().describe("Whether the DM was sent successfully"),
  error: z.string().describe("Error message if the operation failed").optional(),
  channelId: z.string().describe("The ID of the DM channel").optional(),
  timestamp: z.string().describe("The timestamp of the sent message").optional(),
  permalink: z.string().describe("The permalink to the sent message").optional(),
});

export type slackSendDmFromBotOutputType = z.infer<typeof slackSendDmFromBotOutputSchema>;
export type slackSendDmFromBotFunction = ActionFunction<
  slackSendDmFromBotParamsType,
  AuthParamsType,
  slackSendDmFromBotOutputType
>;

export const slackCreateChannelParamsSchema = z.object({
  channelName: z.string().describe("The name of the channel to create (without '#')"),
  isPrivate: z.boolean().describe("Whether to create a private channel (defaults to false)").optional(),
});

export type slackCreateChannelParamsType = z.infer<typeof slackCreateChannelParamsSchema>;

export const slackCreateChannelOutputSchema = z.object({
  success: z.boolean().describe("Whether the channel was created successfully"),
  channelId: z.string().describe("The ID of the created channel").optional(),
  channelUrl: z.string().describe("The URL of the created channel").optional(),
  error: z.string().describe("The error that occurred if the channel was not created successfully").optional(),
});

export type slackCreateChannelOutputType = z.infer<typeof slackCreateChannelOutputSchema>;
export type slackCreateChannelFunction = ActionFunction<
  slackCreateChannelParamsType,
  AuthParamsType,
  slackCreateChannelOutputType
>;

export const slackSendMessageParamsSchema = z.object({
  channelId: z.string().describe("The ID of the channel to send the message to").optional(),
  channelName: z
    .string()
    .describe("The name of the Slack channel to send the message to (e.g. general, alerts)")
    .optional(),
  message: z
    .string()
    .describe(
      "The message content to send to Slack, in Slack mrkdwn: *bold*, _italic_, `code`, <https://example.com|link>. This is not Markdown: **bold** and # headings do not render as intended.",
    ),
  unfurlLinks: z
    .boolean()
    .describe("Whether to enable unfurling of links in the message (defaults to true)")
    .optional(),
  threadTs: z
    .string()
    .describe(
      "The timestamp (ts) of a parent message to reply to in a thread. Obtain this from the `timestamp` field returned by a previous sendMessage call, or from the trailing path segment of a Slack message permalink (e.g. `p1234567890123456` → `1234567890.123456`).",
    )
    .optional(),
  replyBroadcast: z
    .boolean()
    .describe("When replying in a thread (threadTs provided), also post the reply to the channel. Defaults to false.")
    .optional(),
});

export type slackSendMessageParamsType = z.infer<typeof slackSendMessageParamsSchema>;

export const slackSendMessageOutputSchema = z.object({
  success: z.boolean().describe("Whether the message was sent successfully"),
  error: z.string().describe("The error that occurred if the message was not sent successfully").optional(),
  channelId: z.string().describe("The ID of the channel the message was sent to").optional(),
  timestamp: z
    .string()
    .describe(
      "The Slack timestamp (ts) of the sent message. Use this as `threadTs` on a subsequent sendMessage call to reply in a thread.",
    )
    .optional(),
  threadTs: z
    .string()
    .describe("The timestamp of the parent message, if this message was sent as a threaded reply")
    .optional(),
  permalink: z.string().describe("The permalink URL to the sent message").optional(),
});

export type slackSendMessageOutputType = z.infer<typeof slackSendMessageOutputSchema>;
export type slackSendMessageFunction = ActionFunction<
  slackSendMessageParamsType,
  AuthParamsType,
  slackSendMessageOutputType
>;

export const slackGetChannelMessagesParamsSchema = z.object({
  channelId: z
    .string()
    .describe("The ID of the channel to get messages from. Either the channelId or channelName must be provided.")
    .optional(),
  channelName: z
    .string()
    .describe("Name of the channel to summarize. Either the channelId or channelName must be provided.")
    .optional(),
  oldest: z.string().describe("Only messages after this Unix timestamp will be included in results"),
  latest: z
    .string()
    .describe(
      "Only messages before this Unix timestamp will be included. Default is the current time. Use with oldest to create a time range.",
    )
    .optional(),
  limit: z.coerce
    .number()
    .describe(
      "Maximum number of messages to return (1-999). Default is 100. Slack recommends no more than 200 results at a time for performance.",
    )
    .optional(),
  cursor: z
    .string()
    .describe(
      "Pagination cursor from a previous response's next_cursor value. Use to navigate through large result sets.",
    )
    .optional(),
  includeThreadReplies: z
    .boolean()
    .describe("If true, includes all replies for messages that are part of a thread. Default is false.")
    .optional(),
});

export type slackGetChannelMessagesParamsType = z.infer<typeof slackGetChannelMessagesParamsSchema>;

export const slackGetChannelMessagesOutputSchema = z.object({
  messages: z
    .array(
      z
        .object({
          user: z.string().describe("The user who sent the message"),
          text: z.string().describe("The text of the message"),
          ts: z.string().describe("The timestamp of the message"),
        })
        .describe("A message in the channel"),
    )
    .describe("The messages in the channel"),
  hasMore: z
    .boolean()
    .describe("Indicates if there are more messages available beyond the current result set")
    .optional(),
  nextCursor: z
    .string()
    .describe("Cursor to use for fetching the next page of results. Only present when hasMore is true.")
    .optional(),
});

export type slackGetChannelMessagesOutputType = z.infer<typeof slackGetChannelMessagesOutputSchema>;
export type slackGetChannelMessagesFunction = ActionFunction<
  slackGetChannelMessagesParamsType,
  AuthParamsType,
  slackGetChannelMessagesOutputType
>;

export const slackGetChannelMembersParamsSchema = z.object({
  channelId: z.string().describe("The ID of the channel to get members from").optional(),
  channelName: z.string().describe("The name of the channel to get members from").optional(),
});

export type slackGetChannelMembersParamsType = z.infer<typeof slackGetChannelMembersParamsSchema>;

export const slackGetChannelMembersOutputSchema = z.object({
  success: z.boolean().describe("Whether the members were retrieved successfully"),
  members: z
    .array(z.object({ id: z.string(), name: z.string(), email: z.string() }).describe("A member of the channel"))
    .describe("The members of the channel"),
});

export type slackGetChannelMembersOutputType = z.infer<typeof slackGetChannelMembersOutputSchema>;
export type slackGetChannelMembersFunction = ActionFunction<
  slackGetChannelMembersParamsType,
  AuthParamsType,
  slackGetChannelMembersOutputType
>;

export const slackUserSearchSlackParamsSchema = z.object({
  emails: z
    .array(z.string().email())
    .describe(
      "List of participant emails to search conversations for.  If a single email is provided, searches your 1:1 DM with that user  as well as any channel discussions they participated in.  If multiple emails are provided, searches group DMs/MPIMs with those participants  and channel discussions where at least one of them posted.  The current user is always excluded from the participant check.\n",
    )
    .optional(),
  channel: z.string().describe('Channel name or ID. Examples - "#eng-updates", "eng-updates", "C01234567".').optional(),
  topic: z.string().describe('Keyword(s) to search for (e.g., "jogging decision").').optional(),
  timeRange: z
    .enum(["latest", "today", "yesterday", "last_7d", "last_30d", "all"])
    .describe("Optional time filter applied to the search.")
    .default("latest"),
  messageType: z
    .enum(["im", "group", "channel"])
    .describe(
      "Optional filter for the type of messages to search for. If not specified, all message types will be searched.",
    )
    .optional(),
  limit: z.coerce
    .number()
    .gte(1)
    .lte(100)
    .describe("Max matches to request (passed to Slack search; results are then hydrated and sorted newest-first).")
    .default(50),
  fetchAdjacentMessages: z
    .boolean()
    .describe("Fetch surrounding messages for context. Threads always fetch all replies.")
    .default(true),
});

export type slackUserSearchSlackParamsType = z.infer<typeof slackUserSearchSlackParamsSchema>;

export const slackUserSearchSlackOutputSchema = z.object({
  query: z.string().describe("The exact query string sent to Slack’s search API after resolving inputs."),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z.object({
          channelId: z.string().describe("Slack channel/conversation ID (C…/G…/D… or name)."),
          ts: z.string().describe("Slack message timestamp of the hit (or thread root when hydrated as thread)."),
          text: z.string().describe("Message text of the anchor (hit or thread root).").optional(),
          userEmail: z.string().describe("User email of the anchor message’s author (if available).").optional(),
          userName: z.string().describe("User name of the anchor message’s author (if available).").optional(),
          permalink: z
            .string()
            .describe("A Slack permalink to the anchor (message or thread root), if resolvable.")
            .optional(),
          members: z
            .array(
              z.object({
                userId: z.string().describe("The ID of the member").optional(),
                userEmail: z.string().describe("The email of the member").optional(),
                userName: z.string().describe("The name of the member").optional(),
              }),
            )
            .describe("The members of the result")
            .optional(),
          context: z
            .array(
              z.object({
                ts: z.string().describe("Timestamp of the contextual message."),
                text: z.string().describe("Text of the contextual message.").optional(),
                userEmail: z.string().describe("Author user email of the contextual message.").optional(),
                userName: z.string().describe("Author user name of the contextual message.").optional(),
              }),
            )
            .describe(
              "When a hit is in a thread, this is the full thread (root first). Otherwise, a small surrounding context window (~3 before, 5 after).",
            )
            .optional(),
        }),
      }),
    )
    .describe("Hydrated search results (threads or small context windows), sorted by ts desc."),
  currentUser: z
    .object({
      userId: z.string().describe("The ID of the current user"),
      userName: z.string().describe("The name of the current user").optional(),
      userEmail: z.string().describe("The email of the current user").optional(),
    })
    .describe("The current user who's running the search"),
});

export type slackUserSearchSlackOutputType = z.infer<typeof slackUserSearchSlackOutputSchema>;
export type slackUserSearchSlackFunction = ActionFunction<
  slackUserSearchSlackParamsType,
  AuthParamsType,
  slackUserSearchSlackOutputType
>;

export const slackUserSearchSlackRTSParamsSchema = z.object({
  query: z
    .string()
    .describe(
      'The search query string (e.g., "What is project gizmo?", "mobile UX revamp"). If you want to filter by user or channel, leave this field empty and use the userEmails and channelIds fields.',
    )
    .optional(),
  userEmails: z
    .array(z.string())
    .describe(
      'Optional. Users that you want to see messages from. Each value should be a plain-text email (e.g. "user@company.com"). Will be resolved to a Slack user ID and formatted into the query as from:<@U...>.',
    )
    .optional(),
  channelIds: z
    .array(z.string())
    .describe(
      'Optional. Channels that you want to see messages from. Each value can be a Slack channel ID like "C12345678" (or "<#C123...>") OR a channel name like "general" / "#general". Values are formatted into the query as in:<#C...> (ID) or in:#channel-name (name).',
    )
    .optional(),
  channelTypes: z
    .array(z.enum(["public_channel", "private_channel", "mpim", "im"]))
    .describe(
      "Filter by channel types to search (e.g., public_channel, private_channel, mpim, im). If not specified, searches all channel types the user has access to.",
    )
    .optional(),
  contentTypes: z
    .array(z.enum(["messages", "files", "channels"]))
    .describe(
      "Filter by content types to include in search results (e.g., messages, files, channels). If not specified, searches all content types the user has access to.",
    )
    .default(["messages", "files", "channels"]),
  includeBots: z.boolean().describe("Whether to include bot messages in search results.").default(false),
  includeContextMessages: z
    .boolean()
    .describe("Whether to include contextual messages in search results.")
    .default(false),
  limit: z.coerce.number().gte(1).lte(20).describe("Maximum number of results per page (max 20).").default(20),
  before: z
    .string()
    .describe(
      "Optional UNIX timestamp filter. If present, filters for results before this date. Use this field when you want to find messages in a specific date/time range.",
    )
    .optional(),
  after: z
    .string()
    .describe(
      "Optional UNIX timestamp filter. If present, filters for results after this date. Use this field when you want to find messages in a specific date/time range.",
    )
    .optional(),
});

export type slackUserSearchSlackRTSParamsType = z.infer<typeof slackUserSearchSlackRTSParamsSchema>;

export const slackUserSearchSlackRTSOutputSchema = z.object({
  ok: z.boolean().describe("Whether the request was successful."),
  results: z
    .object({
      messages: z
        .array(
          z.object({
            author_user_id: z.string().describe("User ID of the message author."),
            team_id: z.string().describe("Team/workspace ID where the message was posted."),
            channel_id: z.string().describe("Channel ID where the message was posted."),
            message_ts: z.string().describe("Message timestamp."),
            content: z.string().describe("The message content/text."),
            is_author_bot: z.boolean().describe("Whether the message author is a bot."),
            permalink: z.string().describe("Permalink URL to the message in Slack.").optional(),
          }),
        )
        .describe("Array of message results matching the search query.")
        .optional(),
      files: z
        .array(
          z.object({
            file_id: z.string().describe("File ID.").optional(),
            title: z.string().describe("File title.").optional(),
            permalink: z.string().describe("Permalink URL to the file in Slack.").optional(),
          }),
        )
        .describe("Array of file results matching the search query (if files content type was requested).")
        .optional(),
    })
    .describe("Search results containing messages and/or files."),
});

export type slackUserSearchSlackRTSOutputType = z.infer<typeof slackUserSearchSlackRTSOutputSchema>;
export type slackUserSearchSlackRTSFunction = ActionFunction<
  slackUserSearchSlackRTSParamsType,
  AuthParamsType,
  slackUserSearchSlackRTSOutputType
>;

export const mathAddParamsSchema = z.object({
  a: z.coerce.number().describe("The first number to add"),
  b: z.coerce.number().describe("The second number to add"),
});

export type mathAddParamsType = z.infer<typeof mathAddParamsSchema>;

export const mathAddOutputSchema = z.object({ result: z.coerce.number().describe("The sum of the two numbers") });

export type mathAddOutputType = z.infer<typeof mathAddOutputSchema>;
export type mathAddFunction = ActionFunction<mathAddParamsType, AuthParamsType, mathAddOutputType>;

export const confluenceOverwritePageParamsSchema = z.object({
  pageId: z.string().describe("The page id for the page to add content to"),
  title: z.string().describe("The title of the page that should be updated"),
  content: z
    .string()
    .describe(
      "The new body for the page, in Confluence storage format (XHTML-based markup) — the same format returned by fetchPageContent. Markdown and plain text are stored as-is and will not render.",
    ),
});

export type confluenceOverwritePageParamsType = z.infer<typeof confluenceOverwritePageParamsSchema>;

export const confluenceOverwritePageOutputSchema = z.object({
  success: z.boolean().describe("Whether the page was successfully updated"),
  error: z.string().describe("The error that occurred if the page was not successfully updated").optional(),
});

export type confluenceOverwritePageOutputType = z.infer<typeof confluenceOverwritePageOutputSchema>;
export type confluenceOverwritePageFunction = ActionFunction<
  confluenceOverwritePageParamsType,
  AuthParamsType,
  confluenceOverwritePageOutputType
>;

export const confluenceFetchPageContentParamsSchema = z.object({
  pageId: z.string().describe("The ID of the page to fetch content from"),
});

export type confluenceFetchPageContentParamsType = z.infer<typeof confluenceFetchPageContentParamsSchema>;

export const confluenceFetchPageContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the page content was successfully retrieved"),
  error: z.string().describe("The error that occurred if the page content was not successfully retrieved").optional(),
  data: z
    .object({
      pageId: z.string().describe("The ID of the page").optional(),
      title: z.string().describe("The title of the page").optional(),
      content: z.string().describe("The content of the page in storage format (HTML)").optional(),
    })
    .optional(),
});

export type confluenceFetchPageContentOutputType = z.infer<typeof confluenceFetchPageContentOutputSchema>;
export type confluenceFetchPageContentFunction = ActionFunction<
  confluenceFetchPageContentParamsType,
  AuthParamsType,
  confluenceFetchPageContentOutputType
>;

export const confluenceUpdatePageFragmentsParamsSchema = z.object({
  pageId: z.string().describe("The ID of the page to update"),
  tableCellUpdates: z
    .array(
      z.object({
        rowAnchor: z
          .string()
          .describe(
            'Text or markup that uniquely identifies the target row within the page (or within the section given by sectionAnchor), e.g. "2c96d7e295488cec0195b4c0a3890027" or a literal name that appears in the row. Matched against the raw storage-format markup of the row. Note that user mentions are stored as account IDs / user keys, not names; use rowDisplayName (or rowUsername on Data Center) to target a mentioned person by name. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        rowDisplayName: z
          .string()
          .describe(
            'Display name of the Confluence user whose row to edit, e.g. "Jane Doe". The name is resolved via the Confluence user API and the row is the one containing a real @-mention of that user (an <ri:user> element with their account ID, user key or username; mention text inside code blocks or comments does not count). Only an exact, case-insensitive display-name match is accepted; rejected if no user or more than one user matches. On Data Center the lookup scans the confluence-users group and is rejected on very large sites; use rowUsername there instead. If the user is mentioned in more than one row of the searched scope (e.g. their own row and a colleague\'s), the update is rejected as ambiguous: narrow with sectionAnchor / parentSectionAnchor or rowOccurrence. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        rowUsername: z
          .string()
          .describe(
            'Confluence Data Center username (login) of the user whose row to edit, e.g. "jdoe". Looked up exactly via the user API; the row is then located by the user\'s @-mention like rowDisplayName. Works regardless of site size. Not available on Confluence Cloud, where users have no usernames. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        parentSectionAnchor: z
          .string()
          .describe(
            'Optional heading markup of the parent section, e.g. "<h2>Application Development</h2>". The search is first restricted to that heading\'s region (from the heading up to the next heading of the same or a higher level, or to the end of the page for the last section), and sectionAnchor is then resolved inside it. Use it when the same subsection heading (e.g. "<h3>ServiceNow</h3>") appears under more than one parent section. With no sectionAnchor, every table in the parent region is searched. The anchor must match text inside a heading (<h1>-<h6>): occurrences elsewhere (an intro paragraph, a table cell) are ignored, and if it matches no heading at all the update is rejected rather than searching the rest of the page.\n',
          )
          .optional(),
        sectionAnchor: z
          .string()
          .describe(
            'Optional text identifying the section whose table should be edited, e.g. the heading markup "<h3>ServiceNow</h3>". The row is looked up only inside the table containing this text, or the first table after it; when the text is a heading, only rows up to the next heading of the same or a higher level count, so sections laid out in one surrounding table stay separate. Use it when the same rowAnchor appears in more than one table on the page. If the anchor text occurs in several places and the row matches in more than one of the resulting tables, the update is rejected as ambiguous, so prefer distinctive text such as the full heading markup, or add a parentSectionAnchor.\n',
          )
          .optional(),
        rowOccurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index selecting which of the rows matching rowAnchor to edit, in document order (within the section's table(s) if sectionAnchor is given, otherwise across the page). Use it when the rowAnchor is legitimately not unique, e.g. the same label appears in several rows. When omitted, a rowAnchor that matches more than one row is rejected as ambiguous.\n",
          )
          .optional(),
        columnHeader: z
          .string()
          .describe(
            "Header text of the column to update (case-insensitive, matched against the table's header row). Merged header cells (colspan) are accounted for; tables using rowspan must use columnIndex instead. Provide either columnHeader or columnIndex.\n",
          )
          .optional(),
        columnIndex: z.coerce
          .number()
          .int()
          .describe(
            "Zero-based index of the physical cell within the row (the Nth <td>/<th> tag, not accounting for merged cells). Provide either columnHeader or columnIndex.\n",
          )
          .optional(),
        fieldLabel: z
          .string()
          .describe(
            'Label of a field in a key/value table nested inside the located row, e.g. "# of Tickets Closed" or "Jira Stories Completed" in a Metrics cell. The nested row whose first cell reads this label (case-insensitive) is found and the value cell next to the label is updated. Use this instead of columnHeader / columnIndex when the value lives in a sub-table rather than in one of the row\'s own cells; it cannot be combined with them.\n',
          )
          .optional(),
        newContent: z
          .string()
          .describe(
            'New storage-format (XHTML) content for the cell, e.g. "<p>Closed 4 tickets</p>". Must be well-formed (every tag closed) and must not contain table row/cell tags except as part of a complete nested <table>.\n',
          ),
        mode: z
          .enum(["replace", "append", "prepend"])
          .describe("How to apply newContent to the existing cell content. Defaults to replace.")
          .optional(),
      }),
    )
    .describe(
      "Table cells to update. Each entry locates one row by a unique piece of text/markup it contains (rowAnchor, e.g. a user key such as ri:userkey / ri:account-id), by a Confluence user's display name (rowDisplayName) or by their Data Center username (rowUsername), optionally narrowed to a section (parentSectionAnchor / sectionAnchor), and then one cell by column header, column index or nested field label, and replaces (or appends/prepends to) that cell's content. Applied in order, before `replacements`.\n",
    )
    .optional(),
  replacements: z
    .array(
      z.object({
        find: z.string().describe("Exact text/markup to find (case-sensitive, no regex)."),
        replace: z.string().describe("Text/markup to substitute for `find`."),
        replaceAll: z
          .boolean()
          .describe(
            "Replace every occurrence within the scope instead of only the first. Defaults to false. Cannot be combined with occurrence.\n",
          )
          .optional(),
        occurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index of the occurrence of `find` (within the scope) to replace, e.g. 1 for the second match. Defaults to 0 (the first match). Rejected if out of range. Cannot be combined with replaceAll. Occurrences are counted over the raw storage-format markup exactly as `find` is matched (so text inside tag attributes or code-block bodies counts too), against the page as it stands when this replacement runs, i.e. after tableCellUpdates and any earlier replacements have been applied. To change several specific occurrences of the same text in one call, list them from the highest index to the lowest so earlier edits do not shift later indexes.\n",
          )
          .optional(),
        rowAnchor: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing this text/markup. Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowDisplayName: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing the @-mention of the Confluence user with this display name (see tableCellUpdates.rowDisplayName for how the user and row are resolved). Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowUsername: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing the @-mention of the Confluence Data Center user with this username (see tableCellUpdates.rowUsername). Not available on Cloud. Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowOccurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index selecting which of the rows matching the row target to use when it is not unique (document order). Only meaningful together with rowAnchor / rowDisplayName / rowUsername.\n",
          )
          .optional(),
        parentSectionAnchor: z
          .string()
          .describe(
            'Optional heading markup of a parent section, e.g. "<h2>Application Development</h2>". Bounds the search to that heading\'s region (from the heading up to the next heading of the same or a higher level, or to the end of the page for the last section); sectionAnchor and sectionEndAnchor are then resolved inside it, and without them the whole region is the scope. Also disambiguates rowAnchor when the same subsection heading appears under several parents. The anchor must match text inside a heading (<h1>-<h6>): occurrences elsewhere are ignored, and if it matches no heading at all the update is rejected rather than searching the rest of the page.\n',
          )
          .optional(),
        sectionAnchor: z
          .string()
          .describe(
            'Optional. Only search the page body from this text onwards (or use it to disambiguate rowAnchor). The anchor text itself is included in the scope, so `find` may match inside it (e.g. a word in the section heading counts as occurrence 0). Combine with sectionEndAnchor to bound the search to the text between the two anchors; in that case the sectionAnchor must occur exactly once on the page (or, with parentSectionAnchor, exactly once inside that parent\'s region), so prefer distinctive text such as the full heading markup "<h3>ServiceNow</h3>", or add a parentSectionAnchor. The one exception is using identical heading markup for both anchors to target the text between two consecutive identical headings: the closing heading is not counted as a duplicate.\n',
          )
          .optional(),
        sectionEndAnchor: z
          .string()
          .describe(
            'Optional. Stop searching at the first occurrence of this text after sectionAnchor. The end anchor itself is excluded from the scope. Typically the markup of the next heading, e.g. "<h2>Risk | Issues</h2>", or simply "<h2>" to stop at the next <h2> tag written without attributes. Anchors are plain substring matches against the storage-format markup, not structural: "<h2>" does not match "<h2 class=...>" and does not stop at an <h1>, so check the page markup when relying on a generic tag. Without it the search runs to the end of the page (or of the parentSectionAnchor region). Cannot be combined with rowAnchor / rowDisplayName / rowUsername.\n',
          )
          .optional(),
      }),
    )
    .describe(
      "Exact-text replacements to apply to the storage-format body. Each `find` string must be present or the whole update is rejected. `find` and `replace` must open/close the same tags, and replacements may not add, remove, merge or split table rows/cells (use tableCellUpdates for cell content). Optionally scope a replacement to a single table row via rowAnchor, or to the part of the page between sectionAnchor and sectionEndAnchor. Applied in order, after `tableCellUpdates`.\n",
    )
    .optional(),
  requiredMarkers: z
    .array(z.string())
    .describe(
      "Optional list of strings (e.g. section headings, user names, column headers) that must still be present in the page after the update. If any are missing the page is NOT saved and an error is returned.\n",
    )
    .optional(),
});

export type confluenceUpdatePageFragmentsParamsType = z.infer<typeof confluenceUpdatePageFragmentsParamsSchema>;

export const confluenceUpdatePageFragmentsOutputSchema = z.object({
  success: z.boolean().describe("Whether the page was successfully updated"),
  error: z
    .string()
    .describe("The error that occurred if the page was not updated. When set, the page was left unchanged.")
    .optional(),
  pageId: z.string().describe("The ID of the updated page").optional(),
  title: z.string().describe("The title of the updated page").optional(),
  version: z.coerce.number().int().describe("The new version number of the page").optional(),
  cellsUpdated: z.coerce.number().int().describe("Number of table cells that were updated").optional(),
  replacementsApplied: z.coerce
    .number()
    .int()
    .describe("Total number of text occurrences that were replaced")
    .optional(),
});

export type confluenceUpdatePageFragmentsOutputType = z.infer<typeof confluenceUpdatePageFragmentsOutputSchema>;
export type confluenceUpdatePageFragmentsFunction = ActionFunction<
  confluenceUpdatePageFragmentsParamsType,
  AuthParamsType,
  confluenceUpdatePageFragmentsOutputType
>;

export const confluenceCopyPageParamsSchema = z.object({
  sourcePageId: z.string().describe("The ID of the page to copy from."),
  destinationPageId: z
    .string()
    .describe(
      "ID of an EXISTING page to copy into. Its body is replaced with the source page's body (as a new version). Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  parentPageId: z
    .string()
    .describe(
      "ID of a page under which a NEW child page is created with the copied content. Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  spaceKey: z
    .string()
    .describe(
      "Key of a space in which a NEW root-level page is created with the copied content. Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  title: z
    .string()
    .describe(
      "Title for the copy. Defaults to the destination page's current title when destinationPageId is given, otherwise to the source page's title. Confluence requires titles to be unique within a space, so when creating a copy in the same space as the source a different title must be provided.\n",
    )
    .optional(),
  copyAttachments: z
    .boolean()
    .describe(
      "Whether to also copy the source page's attachments to the destination page. Defaults to true. Images and files embedded in the page reference attachments by filename, so disabling this leaves them broken on the copy.\n",
    )
    .optional(),
});

export type confluenceCopyPageParamsType = z.infer<typeof confluenceCopyPageParamsSchema>;

export const confluenceCopyPageOutputSchema = z.object({
  success: z.boolean().describe("Whether the page body was successfully copied"),
  error: z
    .string()
    .describe("The error that occurred if the page was not copied. When set, no page was created or changed.")
    .optional(),
  pageId: z.string().describe("The ID of the page that now contains the copied content").optional(),
  title: z.string().describe("The title of the page that now contains the copied content").optional(),
  version: z.coerce
    .number()
    .int()
    .describe("The version number of the destination page after the copy, when known")
    .optional(),
  pageUrl: z.string().describe("The URL of the page that now contains the copied content, when known").optional(),
  attachmentsCopied: z.coerce
    .number()
    .int()
    .describe("Number of attachments copied to the destination page")
    .optional(),
  warnings: z
    .array(z.string())
    .describe(
      "Non-fatal problems encountered after the body was copied (e.g. an attachment or label that could not be copied). The page body itself was copied successfully whenever success is true.\n",
    )
    .optional(),
});

export type confluenceCopyPageOutputType = z.infer<typeof confluenceCopyPageOutputSchema>;
export type confluenceCopyPageFunction = ActionFunction<
  confluenceCopyPageParamsType,
  AuthParamsType,
  confluenceCopyPageOutputType
>;

export const confluenceDataCenterOverwritePageParamsSchema = z.object({
  pageId: z.string().describe("The page id for the page to add content to"),
  title: z.string().describe("The title of the page that should be updated"),
  content: z
    .string()
    .describe(
      "The new body for the page, in Confluence storage format (XHTML-based markup) — the same format returned by fetchPageContent. Markdown and plain text are stored as-is and will not render.",
    ),
});

export type confluenceDataCenterOverwritePageParamsType = z.infer<typeof confluenceDataCenterOverwritePageParamsSchema>;

export const confluenceDataCenterOverwritePageOutputSchema = z.object({
  success: z.boolean().describe("Whether the page was successfully updated"),
  error: z.string().describe("The error that occurred if the page was not successfully updated").optional(),
});

export type confluenceDataCenterOverwritePageOutputType = z.infer<typeof confluenceDataCenterOverwritePageOutputSchema>;
export type confluenceDataCenterOverwritePageFunction = ActionFunction<
  confluenceDataCenterOverwritePageParamsType,
  AuthParamsType,
  confluenceDataCenterOverwritePageOutputType
>;

export const confluenceDataCenterCreatePageParamsSchema = z.object({
  spaceKey: z.string().describe("The key of the Confluence space to create the page in"),
  title: z.string().describe("The title of the page to create"),
  content: z.string().describe("The content of the page in Confluence storage format (XHTML-based markup)"),
  parentId: z
    .string()
    .describe("Optional ID of the parent page; if provided, the new page will be created as a child of this page")
    .optional(),
});

export type confluenceDataCenterCreatePageParamsType = z.infer<typeof confluenceDataCenterCreatePageParamsSchema>;

export const confluenceDataCenterCreatePageOutputSchema = z.object({
  success: z.boolean().describe("Whether the page was successfully created"),
  error: z.string().describe("The error that occurred if the page was not successfully created").optional(),
  pageId: z.string().describe("The ID of the newly created page").optional(),
  pageUrl: z.string().describe("The URL of the newly created page").optional(),
});

export type confluenceDataCenterCreatePageOutputType = z.infer<typeof confluenceDataCenterCreatePageOutputSchema>;
export type confluenceDataCenterCreatePageFunction = ActionFunction<
  confluenceDataCenterCreatePageParamsType,
  AuthParamsType,
  confluenceDataCenterCreatePageOutputType
>;

export const confluenceDataCenterFetchPageContentParamsSchema = z.object({
  pageId: z.string().describe("The ID of the page to fetch content from"),
});

export type confluenceDataCenterFetchPageContentParamsType = z.infer<
  typeof confluenceDataCenterFetchPageContentParamsSchema
>;

export const confluenceDataCenterFetchPageContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the page content was successfully retrieved"),
  error: z.string().describe("The error that occurred if the page content was not successfully retrieved").optional(),
  data: z
    .object({
      pageId: z.string().describe("The ID of the page").optional(),
      title: z.string().describe("The title of the page").optional(),
      content: z.string().describe("The content of the page in storage format (HTML)").optional(),
    })
    .optional(),
});

export type confluenceDataCenterFetchPageContentOutputType = z.infer<
  typeof confluenceDataCenterFetchPageContentOutputSchema
>;
export type confluenceDataCenterFetchPageContentFunction = ActionFunction<
  confluenceDataCenterFetchPageContentParamsType,
  AuthParamsType,
  confluenceDataCenterFetchPageContentOutputType
>;

export const confluenceDataCenterUpdatePageFragmentsParamsSchema = z.object({
  pageId: z.string().describe("The ID of the page to update"),
  tableCellUpdates: z
    .array(
      z.object({
        rowAnchor: z
          .string()
          .describe(
            'Text or markup that uniquely identifies the target row within the page (or within the section given by sectionAnchor), e.g. "2c96d7e295488cec0195b4c0a3890027" or a literal name that appears in the row. Matched against the raw storage-format markup of the row. Note that user mentions are stored as account IDs / user keys, not names; use rowDisplayName (or rowUsername on Data Center) to target a mentioned person by name. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        rowDisplayName: z
          .string()
          .describe(
            'Display name of the Confluence user whose row to edit, e.g. "Jane Doe". The name is resolved via the Confluence user API and the row is the one containing a real @-mention of that user (an <ri:user> element with their account ID, user key or username; mention text inside code blocks or comments does not count). Only an exact, case-insensitive display-name match is accepted; rejected if no user or more than one user matches. On Data Center the lookup scans the confluence-users group and is rejected on very large sites; use rowUsername there instead. If the user is mentioned in more than one row of the searched scope (e.g. their own row and a colleague\'s), the update is rejected as ambiguous: narrow with sectionAnchor / parentSectionAnchor or rowOccurrence. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        rowUsername: z
          .string()
          .describe(
            'Confluence Data Center username (login) of the user whose row to edit, e.g. "jdoe". Looked up exactly via the user API; the row is then located by the user\'s @-mention like rowDisplayName. Works regardless of site size. Not available on Confluence Cloud, where users have no usernames. Provide exactly one of rowAnchor, rowDisplayName and rowUsername.\n',
          )
          .optional(),
        parentSectionAnchor: z
          .string()
          .describe(
            'Optional heading markup of the parent section, e.g. "<h2>Application Development</h2>". The search is first restricted to that heading\'s region (from the heading up to the next heading of the same or a higher level, or to the end of the page for the last section), and sectionAnchor is then resolved inside it. Use it when the same subsection heading (e.g. "<h3>ServiceNow</h3>") appears under more than one parent section. With no sectionAnchor, every table in the parent region is searched. The anchor must match text inside a heading (<h1>-<h6>): occurrences elsewhere (an intro paragraph, a table cell) are ignored, and if it matches no heading at all the update is rejected rather than searching the rest of the page.\n',
          )
          .optional(),
        sectionAnchor: z
          .string()
          .describe(
            'Optional text identifying the section whose table should be edited, e.g. the heading markup "<h3>ServiceNow</h3>". The row is looked up only inside the table containing this text, or the first table after it; when the text is a heading, only rows up to the next heading of the same or a higher level count, so sections laid out in one surrounding table stay separate. Use it when the same rowAnchor appears in more than one table on the page. If the anchor text occurs in several places and the row matches in more than one of the resulting tables, the update is rejected as ambiguous, so prefer distinctive text such as the full heading markup, or add a parentSectionAnchor.\n',
          )
          .optional(),
        rowOccurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index selecting which of the rows matching rowAnchor to edit, in document order (within the section's table(s) if sectionAnchor is given, otherwise across the page). Use it when the rowAnchor is legitimately not unique, e.g. the same label appears in several rows. When omitted, a rowAnchor that matches more than one row is rejected as ambiguous.\n",
          )
          .optional(),
        columnHeader: z
          .string()
          .describe(
            "Header text of the column to update (case-insensitive, matched against the table's header row). Merged header cells (colspan) are accounted for; tables using rowspan must use columnIndex instead. Provide either columnHeader or columnIndex.\n",
          )
          .optional(),
        columnIndex: z.coerce
          .number()
          .int()
          .describe(
            "Zero-based index of the physical cell within the row (the Nth <td>/<th> tag, not accounting for merged cells). Provide either columnHeader or columnIndex.\n",
          )
          .optional(),
        fieldLabel: z
          .string()
          .describe(
            'Label of a field in a key/value table nested inside the located row, e.g. "# of Tickets Closed" or "Jira Stories Completed" in a Metrics cell. The nested row whose first cell reads this label (case-insensitive) is found and the value cell next to the label is updated. Use this instead of columnHeader / columnIndex when the value lives in a sub-table rather than in one of the row\'s own cells; it cannot be combined with them.\n',
          )
          .optional(),
        newContent: z
          .string()
          .describe(
            'New storage-format (XHTML) content for the cell, e.g. "<p>Closed 4 tickets</p>". Must be well-formed (every tag closed) and must not contain table row/cell tags except as part of a complete nested <table>.\n',
          ),
        mode: z
          .enum(["replace", "append", "prepend"])
          .describe("How to apply newContent to the existing cell content. Defaults to replace.")
          .optional(),
      }),
    )
    .describe(
      "Table cells to update. Each entry locates one row by a unique piece of text/markup it contains (rowAnchor, e.g. a user key such as ri:userkey / ri:account-id), by a Confluence user's display name (rowDisplayName) or by their Data Center username (rowUsername), optionally narrowed to a section (parentSectionAnchor / sectionAnchor), and then one cell by column header, column index or nested field label, and replaces (or appends/prepends to) that cell's content. Applied in order, before `replacements`.\n",
    )
    .optional(),
  replacements: z
    .array(
      z.object({
        find: z.string().describe("Exact text/markup to find (case-sensitive, no regex)."),
        replace: z.string().describe("Text/markup to substitute for `find`."),
        replaceAll: z
          .boolean()
          .describe(
            "Replace every occurrence within the scope instead of only the first. Defaults to false. Cannot be combined with occurrence.\n",
          )
          .optional(),
        occurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index of the occurrence of `find` (within the scope) to replace, e.g. 1 for the second match. Defaults to 0 (the first match). Rejected if out of range. Cannot be combined with replaceAll. Occurrences are counted over the raw storage-format markup exactly as `find` is matched (so text inside tag attributes or code-block bodies counts too), against the page as it stands when this replacement runs, i.e. after tableCellUpdates and any earlier replacements have been applied. To change several specific occurrences of the same text in one call, list them from the highest index to the lowest so earlier edits do not shift later indexes.\n",
          )
          .optional(),
        rowAnchor: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing this text/markup. Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowDisplayName: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing the @-mention of the Confluence user with this display name (see tableCellUpdates.rowDisplayName for how the user and row are resolved). Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowUsername: z
          .string()
          .describe(
            "Optional. Limit the replacement to the table row containing the @-mention of the Confluence Data Center user with this username (see tableCellUpdates.rowUsername). Not available on Cloud. Provide at most one of rowAnchor, rowDisplayName and rowUsername.\n",
          )
          .optional(),
        rowOccurrence: z.coerce
          .number()
          .int()
          .gte(0)
          .describe(
            "Optional zero-based index selecting which of the rows matching the row target to use when it is not unique (document order). Only meaningful together with rowAnchor / rowDisplayName / rowUsername.\n",
          )
          .optional(),
        parentSectionAnchor: z
          .string()
          .describe(
            'Optional heading markup of a parent section, e.g. "<h2>Application Development</h2>". Bounds the search to that heading\'s region (from the heading up to the next heading of the same or a higher level, or to the end of the page for the last section); sectionAnchor and sectionEndAnchor are then resolved inside it, and without them the whole region is the scope. Also disambiguates rowAnchor when the same subsection heading appears under several parents. The anchor must match text inside a heading (<h1>-<h6>): occurrences elsewhere are ignored, and if it matches no heading at all the update is rejected rather than searching the rest of the page.\n',
          )
          .optional(),
        sectionAnchor: z
          .string()
          .describe(
            'Optional. Only search the page body from this text onwards (or use it to disambiguate rowAnchor). The anchor text itself is included in the scope, so `find` may match inside it (e.g. a word in the section heading counts as occurrence 0). Combine with sectionEndAnchor to bound the search to the text between the two anchors; in that case the sectionAnchor must occur exactly once on the page (or, with parentSectionAnchor, exactly once inside that parent\'s region), so prefer distinctive text such as the full heading markup "<h3>ServiceNow</h3>", or add a parentSectionAnchor. The one exception is using identical heading markup for both anchors to target the text between two consecutive identical headings: the closing heading is not counted as a duplicate.\n',
          )
          .optional(),
        sectionEndAnchor: z
          .string()
          .describe(
            'Optional. Stop searching at the first occurrence of this text after sectionAnchor. The end anchor itself is excluded from the scope. Typically the markup of the next heading, e.g. "<h2>Risk | Issues</h2>", or simply "<h2>" to stop at the next <h2> tag written without attributes. Anchors are plain substring matches against the storage-format markup, not structural: "<h2>" does not match "<h2 class=...>" and does not stop at an <h1>, so check the page markup when relying on a generic tag. Without it the search runs to the end of the page (or of the parentSectionAnchor region). Cannot be combined with rowAnchor / rowDisplayName / rowUsername.\n',
          )
          .optional(),
      }),
    )
    .describe(
      "Exact-text replacements to apply to the storage-format body. Each `find` string must be present or the whole update is rejected. `find` and `replace` must open/close the same tags, and replacements may not add, remove, merge or split table rows/cells (use tableCellUpdates for cell content). Optionally scope a replacement to a single table row via rowAnchor, or to the part of the page between sectionAnchor and sectionEndAnchor. Applied in order, after `tableCellUpdates`.\n",
    )
    .optional(),
  requiredMarkers: z
    .array(z.string())
    .describe(
      "Optional list of strings (e.g. section headings, user names, column headers) that must still be present in the page after the update. If any are missing the page is NOT saved and an error is returned.\n",
    )
    .optional(),
});

export type confluenceDataCenterUpdatePageFragmentsParamsType = z.infer<
  typeof confluenceDataCenterUpdatePageFragmentsParamsSchema
>;

export const confluenceDataCenterUpdatePageFragmentsOutputSchema = z.object({
  success: z.boolean().describe("Whether the page was successfully updated"),
  error: z
    .string()
    .describe("The error that occurred if the page was not updated. When set, the page was left unchanged.")
    .optional(),
  pageId: z.string().describe("The ID of the updated page").optional(),
  title: z.string().describe("The title of the updated page").optional(),
  version: z.coerce.number().int().describe("The new version number of the page").optional(),
  cellsUpdated: z.coerce.number().int().describe("Number of table cells that were updated").optional(),
  replacementsApplied: z.coerce
    .number()
    .int()
    .describe("Total number of text occurrences that were replaced")
    .optional(),
});

export type confluenceDataCenterUpdatePageFragmentsOutputType = z.infer<
  typeof confluenceDataCenterUpdatePageFragmentsOutputSchema
>;
export type confluenceDataCenterUpdatePageFragmentsFunction = ActionFunction<
  confluenceDataCenterUpdatePageFragmentsParamsType,
  AuthParamsType,
  confluenceDataCenterUpdatePageFragmentsOutputType
>;

export const confluenceDataCenterCopyPageParamsSchema = z.object({
  sourcePageId: z.string().describe("The ID of the page to copy from."),
  destinationPageId: z
    .string()
    .describe(
      "ID of an EXISTING page to copy into. Its body is replaced with the source page's body (as a new version). Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  parentPageId: z
    .string()
    .describe(
      "ID of a page under which a NEW child page is created with the copied content. Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  spaceKey: z
    .string()
    .describe(
      "Key of a space in which a NEW root-level page is created with the copied content. Provide exactly one of destinationPageId, parentPageId, or spaceKey.\n",
    )
    .optional(),
  title: z
    .string()
    .describe(
      "Title for the copy. Defaults to the destination page's current title when destinationPageId is given, otherwise to the source page's title. Confluence requires titles to be unique within a space, so when creating a copy in the same space as the source a different title must be provided.\n",
    )
    .optional(),
  copyAttachments: z
    .boolean()
    .describe(
      "Whether to also copy the source page's attachments to the destination page. Defaults to true. Images and files embedded in the page reference attachments by filename, so disabling this leaves them broken on the copy.\n",
    )
    .optional(),
});

export type confluenceDataCenterCopyPageParamsType = z.infer<typeof confluenceDataCenterCopyPageParamsSchema>;

export const confluenceDataCenterCopyPageOutputSchema = z.object({
  success: z.boolean().describe("Whether the page body was successfully copied"),
  error: z
    .string()
    .describe("The error that occurred if the page was not copied. When set, no page was created or changed.")
    .optional(),
  pageId: z.string().describe("The ID of the page that now contains the copied content").optional(),
  title: z.string().describe("The title of the page that now contains the copied content").optional(),
  version: z.coerce
    .number()
    .int()
    .describe("The version number of the destination page after the copy, when known")
    .optional(),
  pageUrl: z.string().describe("The URL of the page that now contains the copied content, when known").optional(),
  attachmentsCopied: z.coerce
    .number()
    .int()
    .describe("Number of attachments copied to the destination page")
    .optional(),
  warnings: z
    .array(z.string())
    .describe(
      "Non-fatal problems encountered after the body was copied (e.g. an attachment or label that could not be copied). The page body itself was copied successfully whenever success is true.\n",
    )
    .optional(),
});

export type confluenceDataCenterCopyPageOutputType = z.infer<typeof confluenceDataCenterCopyPageOutputSchema>;
export type confluenceDataCenterCopyPageFunction = ActionFunction<
  confluenceDataCenterCopyPageParamsType,
  AuthParamsType,
  confluenceDataCenterCopyPageOutputType
>;

export const jiraAssignJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  assignee: z.string().describe("The assignee for the ticket, userID or email"),
  issueId: z.string().describe("The issue ID associated with the ticket to be assigned/re-assigned"),
});

export type jiraAssignJiraTicketParamsType = z.infer<typeof jiraAssignJiraTicketParamsSchema>;

export const jiraAssignJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully assigned/reassigned"),
  error: z
    .string()
    .describe("The error that occurred if the ticket was not successfully assigned/reassigned")
    .optional(),
  ticketUrl: z.string().describe("The url to the newly assigned/reassigned Jira ticket").optional(),
});

export type jiraAssignJiraTicketOutputType = z.infer<typeof jiraAssignJiraTicketOutputSchema>;
export type jiraAssignJiraTicketFunction = ActionFunction<
  jiraAssignJiraTicketParamsType,
  AuthParamsType,
  jiraAssignJiraTicketOutputType
>;

export const jiraPublicCommentOnServiceDeskRequestParamsSchema = z.object({
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on"),
  comment: z
    .string()
    .describe(
      "The comment body, as plain text. Unlike the Jira issue comment actions, this text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
});

export type jiraPublicCommentOnServiceDeskRequestParamsType = z.infer<
  typeof jiraPublicCommentOnServiceDeskRequestParamsSchema
>;

export const jiraPublicCommentOnServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraPublicCommentOnServiceDeskRequestOutputType = z.infer<
  typeof jiraPublicCommentOnServiceDeskRequestOutputSchema
>;
export type jiraPublicCommentOnServiceDeskRequestFunction = ActionFunction<
  jiraPublicCommentOnServiceDeskRequestParamsType,
  AuthParamsType,
  jiraPublicCommentOnServiceDeskRequestOutputType
>;

export const jiraCommentJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
});

export type jiraCommentJiraTicketParamsType = z.infer<typeof jiraCommentJiraTicketParamsSchema>;

export const jiraCommentJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraCommentJiraTicketOutputType = z.infer<typeof jiraCommentJiraTicketOutputSchema>;
export type jiraCommentJiraTicketFunction = ActionFunction<
  jiraCommentJiraTicketParamsType,
  AuthParamsType,
  jiraCommentJiraTicketOutputType
>;

export const jiraCommentJiraTicketWithMentionsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text; it is converted to Atlassian Document Format before it is posted. Use [~accountid:ATLASSIAN_ACCOUNT_ID] to @mention users. This action is Jira Cloud only — use commentJiraTicket for Jira Data Center.",
    ),
});

export type jiraCommentJiraTicketWithMentionsParamsType = z.infer<typeof jiraCommentJiraTicketWithMentionsParamsSchema>;

export const jiraCommentJiraTicketWithMentionsOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraCommentJiraTicketWithMentionsOutputType = z.infer<typeof jiraCommentJiraTicketWithMentionsOutputSchema>;
export type jiraCommentJiraTicketWithMentionsFunction = ActionFunction<
  jiraCommentJiraTicketWithMentionsParamsType,
  AuthParamsType,
  jiraCommentJiraTicketWithMentionsOutputType
>;

export const jiraCreateJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  summary: z.string().describe("The summary of the new ticket"),
  description: z
    .string()
    .describe(
      "The description for the new ticket, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
  issueType: z.string().describe("The issue type of the new ticket. Should be Epic, Story, Task, Bug, Sub-task, etc."),
  reporter: z.string().describe("The reporter for the new ticket creation").optional(),
  assignee: z.string().describe("The assignee for the new ticket creation").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the create ticket request")
    .optional(),
});

export type jiraCreateJiraTicketParamsType = z.infer<typeof jiraCreateJiraTicketParamsSchema>;

export const jiraCreateJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully created"),
  ticketUrl: z.string().describe("The url to the created Jira Ticket (only present if success is true)").optional(),
  error: z
    .string()
    .describe("Error message if the ticket creation failed (only present if success is false)")
    .optional(),
});

export type jiraCreateJiraTicketOutputType = z.infer<typeof jiraCreateJiraTicketOutputSchema>;
export type jiraCreateJiraTicketFunction = ActionFunction<
  jiraCreateJiraTicketParamsType,
  AuthParamsType,
  jiraCreateJiraTicketOutputType
>;

export const jiraCreateServiceDeskRequestParamsSchema = z.object({
  serviceDeskId: z.string().describe("The ID of the service desk to create the request in"),
  requestTypeId: z.string().describe("The ID of the request type to use for the new request"),
  summary: z.string().describe("The summary of the new service desk request"),
  description: z
    .string()
    .describe(
      "The description for the new service desk request, as plain text. This text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
  reporter: z
    .string()
    .describe("The email address of the person reporting the issue (for raising on behalf of)")
    .optional(),
});

export type jiraCreateServiceDeskRequestParamsType = z.infer<typeof jiraCreateServiceDeskRequestParamsSchema>;

export const jiraCreateServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the request was created successfully"),
  error: z.string().describe("The error that occurred if the request was not created successfully").optional(),
  issueKey: z.string().describe("The Jira issue key of the created request").optional(),
  webLink: z.string().describe("The link to the customer portal request, if available").optional(),
  currentStatus: z.string().describe("The current status of the created request").optional(),
});

export type jiraCreateServiceDeskRequestOutputType = z.infer<typeof jiraCreateServiceDeskRequestOutputSchema>;
export type jiraCreateServiceDeskRequestFunction = ActionFunction<
  jiraCreateServiceDeskRequestParamsType,
  AuthParamsType,
  jiraCreateServiceDeskRequestOutputType
>;

export const jiraGetJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraGetJiraTicketDetailsParamsType = z.infer<typeof jiraGetJiraTicketDetailsParamsSchema>;

export const jiraGetJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z.object({}).catchall(z.any()).describe("The data of the Jira ticket"),
      }),
    )
    .describe("The results of the Jira ticket")
    .optional(),
});

export type jiraGetJiraTicketDetailsOutputType = z.infer<typeof jiraGetJiraTicketDetailsOutputSchema>;
export type jiraGetJiraTicketDetailsFunction = ActionFunction<
  jiraGetJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraGetJiraTicketDetailsOutputType
>;

export const jiraGetJiraTicketHistoryParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraGetJiraTicketHistoryParamsType = z.infer<typeof jiraGetJiraTicketHistoryParamsSchema>;

export const jiraGetJiraTicketHistoryOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  history: z.array(z.any()).describe("The history data of the Jira ticket").optional(),
});

export type jiraGetJiraTicketHistoryOutputType = z.infer<typeof jiraGetJiraTicketHistoryOutputSchema>;
export type jiraGetJiraTicketHistoryFunction = ActionFunction<
  jiraGetJiraTicketHistoryParamsType,
  AuthParamsType,
  jiraGetJiraTicketHistoryOutputType
>;

export const jiraMoveJiraTicketToProjectParamsSchema = z.object({
  issueId: z.string().describe('The issue ID or key of the ticket to move (e.g. "PROJ-123")'),
  targetProjectKey: z.string().describe('The key of the project to move the ticket to (e.g. "NEWPROJ")'),
  targetIssueType: z
    .string()
    .describe(
      'The issue type in the target project (e.g. "Task", "Bug"). If not provided, will attempt to use the same issue type.',
    )
    .optional(),
});

export type jiraMoveJiraTicketToProjectParamsType = z.infer<typeof jiraMoveJiraTicketToProjectParamsSchema>;

export const jiraMoveJiraTicketToProjectOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully moved"),
  newTicketKey: z.string().describe('The new issue key after moving (e.g. "NEWPROJ-456")').optional(),
  ticketUrl: z.string().describe("The url to the moved Jira ticket").optional(),
  error: z.string().describe("Error message if the move failed").optional(),
});

export type jiraMoveJiraTicketToProjectOutputType = z.infer<typeof jiraMoveJiraTicketToProjectOutputSchema>;
export type jiraMoveJiraTicketToProjectFunction = ActionFunction<
  jiraMoveJiraTicketToProjectParamsType,
  AuthParamsType,
  jiraMoveJiraTicketToProjectOutputType
>;

export const jiraUpdateJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The issue ID associated with the ticket to be updated"),
  summary: z.string().describe("The updated summary").optional(),
  description: z
    .string()
    .describe(
      "The updated description, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
  issueType: z.string().describe("The updated issue type").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the update ticket request")
    .optional(),
});

export type jiraUpdateJiraTicketDetailsParamsType = z.infer<typeof jiraUpdateJiraTicketDetailsParamsSchema>;

export const jiraUpdateJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully updated"),
  ticketUrl: z.string().describe("The url to the Jira ticket (only present if success is true)").optional(),
  error: z.string().describe("Error message if the ticket update failed (only present if success is false)").optional(),
});

export type jiraUpdateJiraTicketDetailsOutputType = z.infer<typeof jiraUpdateJiraTicketDetailsOutputSchema>;
export type jiraUpdateJiraTicketDetailsFunction = ActionFunction<
  jiraUpdateJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraUpdateJiraTicketDetailsOutputType
>;

export const jiraUpdateJiraTicketStatusParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  issueId: z.string().describe("The issue ID associated with the ticket"),
  status: z.string().describe('The status the ticket should be changed to (eg "In Progress", "Closed")'),
});

export type jiraUpdateJiraTicketStatusParamsType = z.infer<typeof jiraUpdateJiraTicketStatusParamsSchema>;

export const jiraUpdateJiraTicketStatusOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the status was not updated successfully").optional(),
  ticketUrl: z.string().describe("The url to the Jira ticket").optional(),
});

export type jiraUpdateJiraTicketStatusOutputType = z.infer<typeof jiraUpdateJiraTicketStatusOutputSchema>;
export type jiraUpdateJiraTicketStatusFunction = ActionFunction<
  jiraUpdateJiraTicketStatusParamsType,
  AuthParamsType,
  jiraUpdateJiraTicketStatusOutputType
>;

export const jiraGetJiraIssuesByQueryParamsSchema = z.object({
  query: z.string().describe("The JQL query to execute"),
  limit: z.coerce
    .number()
    .describe(
      "The maximum number of records to retrieve per call (page size). Defaults to 100. Keep this small enough that the response is not truncated before you read it — if truncation occurs, lower the limit and retry.",
    )
    .optional(),
  nextPageToken: z
    .string()
    .describe(
      "Cursor token returned by the previous response. Pass this to fetch the next page. Omit on the first call. If the system truncates your results (i.e. you receive fewer items than itemsReturned indicates), reduce the limit and retry the same page without advancing the cursor — only move to the next page once you receive a complete, untruncated response.",
    )
    .optional(),
});

export type jiraGetJiraIssuesByQueryParamsType = z.infer<typeof jiraGetJiraIssuesByQueryParamsSchema>;

export const jiraGetJiraIssuesByQueryOutputSchema = z.object({
  itemsReturned: z.coerce
    .number()
    .describe(
      "Number of items fetched by this action. This field intentionally appears before results so it survives system-level response truncation. Warning: the system may truncate the results array before you see it, so you may receive fewer results than this number.",
    )
    .optional(),
  nextPageToken: z
    .string()
    .describe(
      "Cursor token for the next page. Pass this as nextPageToken in the next call. Absent when there are no more results.",
    )
    .optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z
          .object({
            id: z.string().describe("Internal Jira issue ID"),
            key: z.string().describe("Human-readable issue key (e.g. SSPR-123)"),
            summary: z.string().describe("Summary of the issue"),
            description: z.string().describe("Plain text description"),
            url: z.string().describe("The web url of the Jira ticket"),
            project: z.object({ id: z.string().optional(), key: z.string().optional(), name: z.string().optional() }),
            issueType: z.object({ id: z.string().optional(), name: z.string().optional() }),
            status: z.object({
              id: z.string().optional(),
              name: z.string().optional(),
              category: z.string().optional(),
            }),
            assignee: z
              .object({
                id: z.string().describe("The assignee ID").optional(),
                name: z.string().describe("The assignee name").optional(),
                email: z.string().describe("The assignee email").optional(),
              })
              .nullable()
              .describe("The issue assignee")
              .optional(),
            reporter: z
              .object({
                id: z.string().describe("The reporter ID").optional(),
                name: z.string().describe("The reporter name").optional(),
                email: z.string().describe("The reporter email").optional(),
              })
              .nullable()
              .describe("The issue reporter")
              .optional(),
            creator: z
              .object({
                id: z.string().describe("The creator ID").optional(),
                name: z.string().describe("The creator name").optional(),
                email: z.string().describe("The creator email").optional(),
              })
              .nullable()
              .describe("The issue creator")
              .optional(),
            created: z.string().datetime({ offset: true }),
            updated: z.string().datetime({ offset: true }),
            resolution: z.string().nullable().optional(),
            dueDate: z.string().date().nullable().optional(),
            labels: z.array(z.string()).describe("The labels assigned to the issue (empty array if none)").optional(),
          })
          .describe("The result object containing issues"),
      }),
    )
    .describe("The results of the Jira issues")
    .optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type jiraGetJiraIssuesByQueryOutputType = z.infer<typeof jiraGetJiraIssuesByQueryOutputSchema>;
export type jiraGetJiraIssuesByQueryFunction = ActionFunction<
  jiraGetJiraIssuesByQueryParamsType,
  AuthParamsType,
  jiraGetJiraIssuesByQueryOutputType
>;

export const jiraLinkJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe('The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue.'),
  outwardIssueKey: z
    .string()
    .describe('The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue.'),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraLinkJiraIssuesParamsType = z.infer<typeof jiraLinkJiraIssuesParamsSchema>;

export const jiraLinkJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link was successfully created"),
  error: z.string().describe("Error message if the link creation failed (only present if success is false)").optional(),
});

export type jiraLinkJiraIssuesOutputType = z.infer<typeof jiraLinkJiraIssuesOutputSchema>;
export type jiraLinkJiraIssuesFunction = ActionFunction<
  jiraLinkJiraIssuesParamsType,
  AuthParamsType,
  jiraLinkJiraIssuesOutputType
>;

export const jiraLinkAndAssignJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe(
      'The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue that will be assigned the reporter.',
    ),
  outwardIssueKey: z
    .string()
    .describe(
      'The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue whose reporter will be assigned.',
    ),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraLinkAndAssignJiraIssuesParamsType = z.infer<typeof jiraLinkAndAssignJiraIssuesParamsSchema>;

export const jiraLinkAndAssignJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link and assignment were both successfully completed"),
  linkSuccess: z.boolean().describe("Whether the issue link was successfully created").optional(),
  assignSuccess: z.boolean().describe("Whether the reporter was successfully assigned to the inward issue").optional(),
  assignedReporter: z.string().describe("The account ID or username of the reporter that was assigned").optional(),
  error: z.string().describe("Error message if the operation failed (only present if success is false)").optional(),
});

export type jiraLinkAndAssignJiraIssuesOutputType = z.infer<typeof jiraLinkAndAssignJiraIssuesOutputSchema>;
export type jiraLinkAndAssignJiraIssuesFunction = ActionFunction<
  jiraLinkAndAssignJiraIssuesParamsType,
  AuthParamsType,
  jiraLinkAndAssignJiraIssuesOutputType
>;

export const jiraOrgAssignJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  assignee: z.string().describe("The assignee for the ticket, userID or email"),
  issueId: z.string().describe("The issue ID associated with the ticket to be assigned/re-assigned"),
});

export type jiraOrgAssignJiraTicketParamsType = z.infer<typeof jiraOrgAssignJiraTicketParamsSchema>;

export const jiraOrgAssignJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully assigned/reassigned"),
  error: z
    .string()
    .describe("The error that occurred if the ticket was not successfully assigned/reassigned")
    .optional(),
  ticketUrl: z.string().describe("The url to the newly assigned/reassigned Jira ticket").optional(),
});

export type jiraOrgAssignJiraTicketOutputType = z.infer<typeof jiraOrgAssignJiraTicketOutputSchema>;
export type jiraOrgAssignJiraTicketFunction = ActionFunction<
  jiraOrgAssignJiraTicketParamsType,
  AuthParamsType,
  jiraOrgAssignJiraTicketOutputType
>;

export const jiraOrgPublicCommentOnServiceDeskRequestParamsSchema = z.object({
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on"),
  comment: z
    .string()
    .describe(
      "The comment body, as plain text. Unlike the Jira issue comment actions, this text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
});

export type jiraOrgPublicCommentOnServiceDeskRequestParamsType = z.infer<
  typeof jiraOrgPublicCommentOnServiceDeskRequestParamsSchema
>;

export const jiraOrgPublicCommentOnServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraOrgPublicCommentOnServiceDeskRequestOutputType = z.infer<
  typeof jiraOrgPublicCommentOnServiceDeskRequestOutputSchema
>;
export type jiraOrgPublicCommentOnServiceDeskRequestFunction = ActionFunction<
  jiraOrgPublicCommentOnServiceDeskRequestParamsType,
  AuthParamsType,
  jiraOrgPublicCommentOnServiceDeskRequestOutputType
>;

export const jiraOrgCommentJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
});

export type jiraOrgCommentJiraTicketParamsType = z.infer<typeof jiraOrgCommentJiraTicketParamsSchema>;

export const jiraOrgCommentJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraOrgCommentJiraTicketOutputType = z.infer<typeof jiraOrgCommentJiraTicketOutputSchema>;
export type jiraOrgCommentJiraTicketFunction = ActionFunction<
  jiraOrgCommentJiraTicketParamsType,
  AuthParamsType,
  jiraOrgCommentJiraTicketOutputType
>;

export const jiraOrgCommentJiraTicketWithMentionsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text; it is converted to Atlassian Document Format before it is posted. Use [~accountid:ATLASSIAN_ACCOUNT_ID] to @mention users. This action is Jira Cloud only — use commentJiraTicket for Jira Data Center.",
    ),
});

export type jiraOrgCommentJiraTicketWithMentionsParamsType = z.infer<
  typeof jiraOrgCommentJiraTicketWithMentionsParamsSchema
>;

export const jiraOrgCommentJiraTicketWithMentionsOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraOrgCommentJiraTicketWithMentionsOutputType = z.infer<
  typeof jiraOrgCommentJiraTicketWithMentionsOutputSchema
>;
export type jiraOrgCommentJiraTicketWithMentionsFunction = ActionFunction<
  jiraOrgCommentJiraTicketWithMentionsParamsType,
  AuthParamsType,
  jiraOrgCommentJiraTicketWithMentionsOutputType
>;

export const jiraOrgCreateJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  summary: z.string().describe("The summary of the new ticket"),
  description: z
    .string()
    .describe(
      "The description for the new ticket, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
  issueType: z.string().describe("The issue type of the new ticket. Should be Epic, Story, Task, Bug, Sub-task, etc."),
  reporter: z.string().describe("The reporter for the new ticket creation").optional(),
  assignee: z.string().describe("The assignee for the new ticket creation").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the create ticket request")
    .optional(),
});

export type jiraOrgCreateJiraTicketParamsType = z.infer<typeof jiraOrgCreateJiraTicketParamsSchema>;

export const jiraOrgCreateJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully created"),
  ticketUrl: z.string().describe("The url to the created Jira Ticket (only present if success is true)").optional(),
  error: z
    .string()
    .describe("Error message if the ticket creation failed (only present if success is false)")
    .optional(),
});

export type jiraOrgCreateJiraTicketOutputType = z.infer<typeof jiraOrgCreateJiraTicketOutputSchema>;
export type jiraOrgCreateJiraTicketFunction = ActionFunction<
  jiraOrgCreateJiraTicketParamsType,
  AuthParamsType,
  jiraOrgCreateJiraTicketOutputType
>;

export const jiraOrgCreateServiceDeskRequestParamsSchema = z.object({
  serviceDeskId: z.string().describe("The ID of the service desk to create the request in"),
  requestTypeId: z.string().describe("The ID of the request type to use for the new request"),
  summary: z.string().describe("The summary of the new service desk request"),
  description: z
    .string()
    .describe(
      "The description for the new service desk request, as plain text. This text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
  reporter: z
    .string()
    .describe("The email address of the person reporting the issue (for raising on behalf of)")
    .optional(),
});

export type jiraOrgCreateServiceDeskRequestParamsType = z.infer<typeof jiraOrgCreateServiceDeskRequestParamsSchema>;

export const jiraOrgCreateServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the request was created successfully"),
  error: z.string().describe("The error that occurred if the request was not created successfully").optional(),
  issueKey: z.string().describe("The Jira issue key of the created request").optional(),
  webLink: z.string().describe("The link to the customer portal request, if available").optional(),
  currentStatus: z.string().describe("The current status of the created request").optional(),
});

export type jiraOrgCreateServiceDeskRequestOutputType = z.infer<typeof jiraOrgCreateServiceDeskRequestOutputSchema>;
export type jiraOrgCreateServiceDeskRequestFunction = ActionFunction<
  jiraOrgCreateServiceDeskRequestParamsType,
  AuthParamsType,
  jiraOrgCreateServiceDeskRequestOutputType
>;

export const jiraOrgGetJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraOrgGetJiraTicketDetailsParamsType = z.infer<typeof jiraOrgGetJiraTicketDetailsParamsSchema>;

export const jiraOrgGetJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z.object({}).catchall(z.any()).describe("The data of the Jira ticket"),
      }),
    )
    .describe("The results of the Jira ticket")
    .optional(),
});

export type jiraOrgGetJiraTicketDetailsOutputType = z.infer<typeof jiraOrgGetJiraTicketDetailsOutputSchema>;
export type jiraOrgGetJiraTicketDetailsFunction = ActionFunction<
  jiraOrgGetJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraOrgGetJiraTicketDetailsOutputType
>;

export const jiraOrgGetJiraTicketHistoryParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraOrgGetJiraTicketHistoryParamsType = z.infer<typeof jiraOrgGetJiraTicketHistoryParamsSchema>;

export const jiraOrgGetJiraTicketHistoryOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  history: z.array(z.any()).describe("The history data of the Jira ticket").optional(),
});

export type jiraOrgGetJiraTicketHistoryOutputType = z.infer<typeof jiraOrgGetJiraTicketHistoryOutputSchema>;
export type jiraOrgGetJiraTicketHistoryFunction = ActionFunction<
  jiraOrgGetJiraTicketHistoryParamsType,
  AuthParamsType,
  jiraOrgGetJiraTicketHistoryOutputType
>;

export const jiraOrgMoveJiraTicketToProjectParamsSchema = z.object({
  issueId: z.string().describe('The issue ID or key of the ticket to move (e.g. "PROJ-123")'),
  targetProjectKey: z.string().describe('The key of the project to move the ticket to (e.g. "NEWPROJ")'),
  targetIssueType: z
    .string()
    .describe(
      'The issue type in the target project (e.g. "Task", "Bug"). If not provided, will attempt to use the same issue type.',
    )
    .optional(),
});

export type jiraOrgMoveJiraTicketToProjectParamsType = z.infer<typeof jiraOrgMoveJiraTicketToProjectParamsSchema>;

export const jiraOrgMoveJiraTicketToProjectOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully moved"),
  newTicketKey: z.string().describe('The new issue key after moving (e.g. "NEWPROJ-456")').optional(),
  ticketUrl: z.string().describe("The url to the moved Jira ticket").optional(),
  error: z.string().describe("Error message if the move failed").optional(),
});

export type jiraOrgMoveJiraTicketToProjectOutputType = z.infer<typeof jiraOrgMoveJiraTicketToProjectOutputSchema>;
export type jiraOrgMoveJiraTicketToProjectFunction = ActionFunction<
  jiraOrgMoveJiraTicketToProjectParamsType,
  AuthParamsType,
  jiraOrgMoveJiraTicketToProjectOutputType
>;

export const jiraOrgUpdateJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The issue ID associated with the ticket to be updated"),
  summary: z.string().describe("The updated summary").optional(),
  description: z
    .string()
    .describe(
      "The updated description, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
  issueType: z.string().describe("The updated issue type").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the update ticket request")
    .optional(),
});

export type jiraOrgUpdateJiraTicketDetailsParamsType = z.infer<typeof jiraOrgUpdateJiraTicketDetailsParamsSchema>;

export const jiraOrgUpdateJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully updated"),
  ticketUrl: z.string().describe("The url to the Jira ticket (only present if success is true)").optional(),
  error: z.string().describe("Error message if the ticket update failed (only present if success is false)").optional(),
});

export type jiraOrgUpdateJiraTicketDetailsOutputType = z.infer<typeof jiraOrgUpdateJiraTicketDetailsOutputSchema>;
export type jiraOrgUpdateJiraTicketDetailsFunction = ActionFunction<
  jiraOrgUpdateJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraOrgUpdateJiraTicketDetailsOutputType
>;

export const jiraOrgUpdateJiraTicketStatusParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  issueId: z.string().describe("The issue ID associated with the ticket"),
  status: z.string().describe('The status the ticket should be changed to (eg "In Progress", "Closed")'),
});

export type jiraOrgUpdateJiraTicketStatusParamsType = z.infer<typeof jiraOrgUpdateJiraTicketStatusParamsSchema>;

export const jiraOrgUpdateJiraTicketStatusOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the status was not updated successfully").optional(),
  ticketUrl: z.string().describe("The url to the Jira ticket").optional(),
});

export type jiraOrgUpdateJiraTicketStatusOutputType = z.infer<typeof jiraOrgUpdateJiraTicketStatusOutputSchema>;
export type jiraOrgUpdateJiraTicketStatusFunction = ActionFunction<
  jiraOrgUpdateJiraTicketStatusParamsType,
  AuthParamsType,
  jiraOrgUpdateJiraTicketStatusOutputType
>;

export const jiraOrgGetJiraIssuesByQueryParamsSchema = z.object({
  query: z.string().describe("The JQL query to execute"),
  limit: z.coerce
    .number()
    .describe(
      "The maximum number of records to retrieve per call (page size). Defaults to 100. Keep this small enough that the response is not truncated before you read it — if truncation occurs, lower the limit and retry.",
    )
    .optional(),
  nextPageToken: z
    .string()
    .describe(
      "Cursor token returned by the previous response. Pass this to fetch the next page. Omit on the first call. If the system truncates your results (i.e. you receive fewer items than itemsReturned indicates), reduce the limit and retry the same page without advancing the cursor — only move to the next page once you receive a complete, untruncated response.",
    )
    .optional(),
});

export type jiraOrgGetJiraIssuesByQueryParamsType = z.infer<typeof jiraOrgGetJiraIssuesByQueryParamsSchema>;

export const jiraOrgGetJiraIssuesByQueryOutputSchema = z.object({
  itemsReturned: z.coerce
    .number()
    .describe(
      "Number of items fetched by this action. This field intentionally appears before results so it survives system-level response truncation. Warning: the system may truncate the results array before you see it, so you may receive fewer results than this number.",
    )
    .optional(),
  nextPageToken: z
    .string()
    .describe(
      "Cursor token for the next page. Pass this as nextPageToken in the next call. Absent when there are no more results.",
    )
    .optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z
          .object({
            id: z.string().describe("Internal Jira issue ID"),
            key: z.string().describe("Human-readable issue key (e.g. SSPR-123)"),
            summary: z.string().describe("Summary of the issue"),
            description: z.string().describe("Plain text description"),
            url: z.string().describe("The web url of the Jira ticket"),
            project: z.object({ id: z.string().optional(), key: z.string().optional(), name: z.string().optional() }),
            issueType: z.object({ id: z.string().optional(), name: z.string().optional() }),
            status: z.object({
              id: z.string().optional(),
              name: z.string().optional(),
              category: z.string().optional(),
            }),
            assignee: z
              .object({
                id: z.string().describe("The assignee ID").optional(),
                name: z.string().describe("The assignee name").optional(),
                email: z.string().describe("The assignee email").optional(),
              })
              .nullable()
              .describe("The issue assignee")
              .optional(),
            reporter: z
              .object({
                id: z.string().describe("The reporter ID").optional(),
                name: z.string().describe("The reporter name").optional(),
                email: z.string().describe("The reporter email").optional(),
              })
              .nullable()
              .describe("The issue reporter")
              .optional(),
            creator: z
              .object({
                id: z.string().describe("The creator ID").optional(),
                name: z.string().describe("The creator name").optional(),
                email: z.string().describe("The creator email").optional(),
              })
              .nullable()
              .describe("The issue creator")
              .optional(),
            created: z.string().datetime({ offset: true }),
            updated: z.string().datetime({ offset: true }),
            resolution: z.string().nullable().optional(),
            dueDate: z.string().date().nullable().optional(),
            labels: z.array(z.string()).describe("The labels assigned to the issue (empty array if none)").optional(),
          })
          .describe("The result object containing issues"),
      }),
    )
    .describe("The results of the Jira issues")
    .optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type jiraOrgGetJiraIssuesByQueryOutputType = z.infer<typeof jiraOrgGetJiraIssuesByQueryOutputSchema>;
export type jiraOrgGetJiraIssuesByQueryFunction = ActionFunction<
  jiraOrgGetJiraIssuesByQueryParamsType,
  AuthParamsType,
  jiraOrgGetJiraIssuesByQueryOutputType
>;

export const jiraOrgLinkJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe('The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue.'),
  outwardIssueKey: z
    .string()
    .describe('The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue.'),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraOrgLinkJiraIssuesParamsType = z.infer<typeof jiraOrgLinkJiraIssuesParamsSchema>;

export const jiraOrgLinkJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link was successfully created"),
  error: z.string().describe("Error message if the link creation failed (only present if success is false)").optional(),
});

export type jiraOrgLinkJiraIssuesOutputType = z.infer<typeof jiraOrgLinkJiraIssuesOutputSchema>;
export type jiraOrgLinkJiraIssuesFunction = ActionFunction<
  jiraOrgLinkJiraIssuesParamsType,
  AuthParamsType,
  jiraOrgLinkJiraIssuesOutputType
>;

export const jiraOrgLinkAndAssignJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe(
      'The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue that will be assigned the reporter.',
    ),
  outwardIssueKey: z
    .string()
    .describe(
      'The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue whose reporter will be assigned.',
    ),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraOrgLinkAndAssignJiraIssuesParamsType = z.infer<typeof jiraOrgLinkAndAssignJiraIssuesParamsSchema>;

export const jiraOrgLinkAndAssignJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link and assignment were both successfully completed"),
  linkSuccess: z.boolean().describe("Whether the issue link was successfully created").optional(),
  assignSuccess: z.boolean().describe("Whether the reporter was successfully assigned to the inward issue").optional(),
  assignedReporter: z.string().describe("The account ID or username of the reporter that was assigned").optional(),
  error: z.string().describe("Error message if the operation failed (only present if success is false)").optional(),
});

export type jiraOrgLinkAndAssignJiraIssuesOutputType = z.infer<typeof jiraOrgLinkAndAssignJiraIssuesOutputSchema>;
export type jiraOrgLinkAndAssignJiraIssuesFunction = ActionFunction<
  jiraOrgLinkAndAssignJiraIssuesParamsType,
  AuthParamsType,
  jiraOrgLinkAndAssignJiraIssuesOutputType
>;

export const jiraDataCenterAssignJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  assignee: z.string().describe("The assignee for the ticket, userID or email"),
  issueId: z.string().describe("The issue ID associated with the ticket to be assigned/re-assigned"),
});

export type jiraDataCenterAssignJiraTicketParamsType = z.infer<typeof jiraDataCenterAssignJiraTicketParamsSchema>;

export const jiraDataCenterAssignJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully assigned/reassigned"),
  error: z
    .string()
    .describe("The error that occurred if the ticket was not successfully assigned/reassigned")
    .optional(),
  ticketUrl: z.string().describe("The url to the newly assigned/reassigned Jira ticket").optional(),
});

export type jiraDataCenterAssignJiraTicketOutputType = z.infer<typeof jiraDataCenterAssignJiraTicketOutputSchema>;
export type jiraDataCenterAssignJiraTicketFunction = ActionFunction<
  jiraDataCenterAssignJiraTicketParamsType,
  AuthParamsType,
  jiraDataCenterAssignJiraTicketOutputType
>;

export const jiraDataCenterPublicCommentOnServiceDeskRequestParamsSchema = z.object({
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on"),
  comment: z
    .string()
    .describe(
      "The comment body, as plain text. Unlike the Jira issue comment actions, this text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
});

export type jiraDataCenterPublicCommentOnServiceDeskRequestParamsType = z.infer<
  typeof jiraDataCenterPublicCommentOnServiceDeskRequestParamsSchema
>;

export const jiraDataCenterPublicCommentOnServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraDataCenterPublicCommentOnServiceDeskRequestOutputType = z.infer<
  typeof jiraDataCenterPublicCommentOnServiceDeskRequestOutputSchema
>;
export type jiraDataCenterPublicCommentOnServiceDeskRequestFunction = ActionFunction<
  jiraDataCenterPublicCommentOnServiceDeskRequestParamsType,
  AuthParamsType,
  jiraDataCenterPublicCommentOnServiceDeskRequestOutputType
>;

export const jiraDataCenterCommentJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
});

export type jiraDataCenterCommentJiraTicketParamsType = z.infer<typeof jiraDataCenterCommentJiraTicketParamsSchema>;

export const jiraDataCenterCommentJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraDataCenterCommentJiraTicketOutputType = z.infer<typeof jiraDataCenterCommentJiraTicketOutputSchema>;
export type jiraDataCenterCommentJiraTicketFunction = ActionFunction<
  jiraDataCenterCommentJiraTicketParamsType,
  AuthParamsType,
  jiraDataCenterCommentJiraTicketOutputType
>;

export const jiraDataCenterCommentJiraTicketWithMentionsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project to which the ticket you want to comment on belongs."),
  issueId: z.string().describe("The issue ID associated with the ticket to be commented on."),
  comment: z
    .string()
    .describe(
      "The comment body, as Markdown-formatted text; it is converted to Atlassian Document Format before it is posted. Use [~accountid:ATLASSIAN_ACCOUNT_ID] to @mention users. This action is Jira Cloud only — use commentJiraTicket for Jira Data Center.",
    ),
});

export type jiraDataCenterCommentJiraTicketWithMentionsParamsType = z.infer<
  typeof jiraDataCenterCommentJiraTicketWithMentionsParamsSchema
>;

export const jiraDataCenterCommentJiraTicketWithMentionsOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was sent successfully"),
  error: z.string().describe("The error that occurred if the comment was not sent successfully").optional(),
  commentUrl: z.string().describe("The url to the created Jira comment").optional(),
});

export type jiraDataCenterCommentJiraTicketWithMentionsOutputType = z.infer<
  typeof jiraDataCenterCommentJiraTicketWithMentionsOutputSchema
>;
export type jiraDataCenterCommentJiraTicketWithMentionsFunction = ActionFunction<
  jiraDataCenterCommentJiraTicketWithMentionsParamsType,
  AuthParamsType,
  jiraDataCenterCommentJiraTicketWithMentionsOutputType
>;

export const jiraDataCenterCreateJiraTicketParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  summary: z.string().describe("The summary of the new ticket"),
  description: z
    .string()
    .describe(
      "The description for the new ticket, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    ),
  issueType: z.string().describe("The issue type of the new ticket. Should be Epic, Story, Task, Bug, Sub-task, etc."),
  reporter: z.string().describe("The reporter for the new ticket creation").optional(),
  assignee: z.string().describe("The assignee for the new ticket creation").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the create ticket request")
    .optional(),
});

export type jiraDataCenterCreateJiraTicketParamsType = z.infer<typeof jiraDataCenterCreateJiraTicketParamsSchema>;

export const jiraDataCenterCreateJiraTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully created"),
  ticketUrl: z.string().describe("The url to the created Jira Ticket (only present if success is true)").optional(),
  error: z
    .string()
    .describe("Error message if the ticket creation failed (only present if success is false)")
    .optional(),
});

export type jiraDataCenterCreateJiraTicketOutputType = z.infer<typeof jiraDataCenterCreateJiraTicketOutputSchema>;
export type jiraDataCenterCreateJiraTicketFunction = ActionFunction<
  jiraDataCenterCreateJiraTicketParamsType,
  AuthParamsType,
  jiraDataCenterCreateJiraTicketOutputType
>;

export const jiraDataCenterCreateServiceDeskRequestParamsSchema = z.object({
  serviceDeskId: z.string().describe("The ID of the service desk to create the request in"),
  requestTypeId: z.string().describe("The ID of the request type to use for the new request"),
  summary: z.string().describe("The summary of the new service desk request"),
  description: z
    .string()
    .describe(
      "The description for the new service desk request, as plain text. This text is sent to the Service Desk API unchanged, with no Markdown conversion.",
    ),
  reporter: z
    .string()
    .describe("The email address of the person reporting the issue (for raising on behalf of)")
    .optional(),
});

export type jiraDataCenterCreateServiceDeskRequestParamsType = z.infer<
  typeof jiraDataCenterCreateServiceDeskRequestParamsSchema
>;

export const jiraDataCenterCreateServiceDeskRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the request was created successfully"),
  error: z.string().describe("The error that occurred if the request was not created successfully").optional(),
  issueKey: z.string().describe("The Jira issue key of the created request").optional(),
  webLink: z.string().describe("The link to the customer portal request, if available").optional(),
  currentStatus: z.string().describe("The current status of the created request").optional(),
});

export type jiraDataCenterCreateServiceDeskRequestOutputType = z.infer<
  typeof jiraDataCenterCreateServiceDeskRequestOutputSchema
>;
export type jiraDataCenterCreateServiceDeskRequestFunction = ActionFunction<
  jiraDataCenterCreateServiceDeskRequestParamsType,
  AuthParamsType,
  jiraDataCenterCreateServiceDeskRequestOutputType
>;

export const jiraDataCenterGetJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraDataCenterGetJiraTicketDetailsParamsType = z.infer<
  typeof jiraDataCenterGetJiraTicketDetailsParamsSchema
>;

export const jiraDataCenterGetJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z.object({}).catchall(z.any()).describe("The data of the Jira ticket"),
      }),
    )
    .describe("The results of the Jira ticket")
    .optional(),
});

export type jiraDataCenterGetJiraTicketDetailsOutputType = z.infer<
  typeof jiraDataCenterGetJiraTicketDetailsOutputSchema
>;
export type jiraDataCenterGetJiraTicketDetailsFunction = ActionFunction<
  jiraDataCenterGetJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraDataCenterGetJiraTicketDetailsOutputType
>;

export const jiraDataCenterGetJiraTicketHistoryParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The ID of the ticket"),
});

export type jiraDataCenterGetJiraTicketHistoryParamsType = z.infer<
  typeof jiraDataCenterGetJiraTicketHistoryParamsSchema
>;

export const jiraDataCenterGetJiraTicketHistoryOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the retrieval was unsuccessful").optional(),
  history: z.array(z.any()).describe("The history data of the Jira ticket").optional(),
});

export type jiraDataCenterGetJiraTicketHistoryOutputType = z.infer<
  typeof jiraDataCenterGetJiraTicketHistoryOutputSchema
>;
export type jiraDataCenterGetJiraTicketHistoryFunction = ActionFunction<
  jiraDataCenterGetJiraTicketHistoryParamsType,
  AuthParamsType,
  jiraDataCenterGetJiraTicketHistoryOutputType
>;

export const jiraDataCenterMoveJiraTicketToProjectParamsSchema = z.object({
  issueId: z.string().describe('The issue ID or key of the ticket to move (e.g. "PROJ-123")'),
  targetProjectKey: z.string().describe('The key of the project to move the ticket to (e.g. "NEWPROJ")'),
  targetIssueType: z
    .string()
    .describe(
      'The issue type in the target project (e.g. "Task", "Bug"). If not provided, will attempt to use the same issue type.',
    )
    .optional(),
});

export type jiraDataCenterMoveJiraTicketToProjectParamsType = z.infer<
  typeof jiraDataCenterMoveJiraTicketToProjectParamsSchema
>;

export const jiraDataCenterMoveJiraTicketToProjectOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully moved"),
  newTicketKey: z.string().describe('The new issue key after moving (e.g. "NEWPROJ-456")').optional(),
  ticketUrl: z.string().describe("The url to the moved Jira ticket").optional(),
  error: z.string().describe("Error message if the move failed").optional(),
});

export type jiraDataCenterMoveJiraTicketToProjectOutputType = z.infer<
  typeof jiraDataCenterMoveJiraTicketToProjectOutputSchema
>;
export type jiraDataCenterMoveJiraTicketToProjectFunction = ActionFunction<
  jiraDataCenterMoveJiraTicketToProjectParamsType,
  AuthParamsType,
  jiraDataCenterMoveJiraTicketToProjectOutputType
>;

export const jiraDataCenterUpdateJiraTicketDetailsParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project the ticket belongs to."),
  issueId: z.string().describe("The issue ID associated with the ticket to be updated"),
  summary: z.string().describe("The updated summary").optional(),
  description: z
    .string()
    .describe(
      "The updated description, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
  issueType: z.string().describe("The updated issue type").optional(),
  requestTypeId: z.string().describe("The request type ID for Jira Service Management tickets").optional(),
  customFields: z
    .object({})
    .catchall(z.any())
    .describe("Custom fields to be set on the update ticket request")
    .optional(),
});

export type jiraDataCenterUpdateJiraTicketDetailsParamsType = z.infer<
  typeof jiraDataCenterUpdateJiraTicketDetailsParamsSchema
>;

export const jiraDataCenterUpdateJiraTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the ticket was successfully updated"),
  ticketUrl: z.string().describe("The url to the Jira ticket (only present if success is true)").optional(),
  error: z.string().describe("Error message if the ticket update failed (only present if success is false)").optional(),
});

export type jiraDataCenterUpdateJiraTicketDetailsOutputType = z.infer<
  typeof jiraDataCenterUpdateJiraTicketDetailsOutputSchema
>;
export type jiraDataCenterUpdateJiraTicketDetailsFunction = ActionFunction<
  jiraDataCenterUpdateJiraTicketDetailsParamsType,
  AuthParamsType,
  jiraDataCenterUpdateJiraTicketDetailsOutputType
>;

export const jiraDataCenterUpdateJiraTicketStatusParamsSchema = z.object({
  projectKey: z.string().describe("The key for the project you want to add the ticket to."),
  issueId: z.string().describe("The issue ID associated with the ticket"),
  status: z.string().describe('The status the ticket should be changed to (eg "In Progress", "Closed")'),
});

export type jiraDataCenterUpdateJiraTicketStatusParamsType = z.infer<
  typeof jiraDataCenterUpdateJiraTicketStatusParamsSchema
>;

export const jiraDataCenterUpdateJiraTicketStatusOutputSchema = z.object({
  success: z.boolean().describe("Whether the status was updated successfully"),
  error: z.string().describe("The error that occurred if the status was not updated successfully").optional(),
  ticketUrl: z.string().describe("The url to the Jira ticket").optional(),
});

export type jiraDataCenterUpdateJiraTicketStatusOutputType = z.infer<
  typeof jiraDataCenterUpdateJiraTicketStatusOutputSchema
>;
export type jiraDataCenterUpdateJiraTicketStatusFunction = ActionFunction<
  jiraDataCenterUpdateJiraTicketStatusParamsType,
  AuthParamsType,
  jiraDataCenterUpdateJiraTicketStatusOutputType
>;

export const jiraDataCenterGetJiraIssuesByQueryParamsSchema = z.object({
  query: z.string().describe("The JQL query to execute"),
  limit: z.coerce
    .number()
    .describe(
      "The maximum number of records to retrieve per call (page size). Defaults to 100. Keep this small enough that the response is not truncated before you read it — if truncation occurs, lower the limit and retry.",
    )
    .optional(),
});

export type jiraDataCenterGetJiraIssuesByQueryParamsType = z.infer<
  typeof jiraDataCenterGetJiraIssuesByQueryParamsSchema
>;

export const jiraDataCenterGetJiraIssuesByQueryOutputSchema = z.object({
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z
          .object({
            id: z.string().describe("Internal Jira issue ID"),
            key: z.string().describe("Human-readable issue key (e.g. SSPR-123)"),
            summary: z.string().describe("Summary of the issue"),
            description: z.string().describe("Plain text description"),
            url: z.string().describe("The web url of the Jira ticket"),
            project: z.object({ id: z.string().optional(), key: z.string().optional(), name: z.string().optional() }),
            issueType: z.object({ id: z.string().optional(), name: z.string().optional() }),
            status: z.object({
              id: z.string().optional(),
              name: z.string().optional(),
              category: z.string().optional(),
            }),
            assignee: z
              .object({
                id: z.string().describe("The assignee ID").optional(),
                name: z.string().describe("The assignee name").optional(),
                email: z.string().describe("The assignee email").optional(),
              })
              .nullable()
              .describe("The issue assignee")
              .optional(),
            reporter: z
              .object({
                id: z.string().describe("The reporter ID").optional(),
                name: z.string().describe("The reporter name").optional(),
                email: z.string().describe("The reporter email").optional(),
              })
              .nullable()
              .describe("The issue reporter")
              .optional(),
            creator: z
              .object({
                id: z.string().describe("The creator ID").optional(),
                name: z.string().describe("The creator name").optional(),
                email: z.string().describe("The creator email").optional(),
              })
              .nullable()
              .describe("The issue creator")
              .optional(),
            created: z.string().datetime({ offset: true }),
            updated: z.string().datetime({ offset: true }),
            resolution: z.string().nullable().optional(),
            dueDate: z.string().date().nullable().optional(),
            labels: z.array(z.string()).describe("The labels assigned to the issue (empty array if none)").optional(),
          })
          .describe("The result object containing issues"),
      }),
    )
    .describe("The results of the Jira issues")
    .optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type jiraDataCenterGetJiraIssuesByQueryOutputType = z.infer<
  typeof jiraDataCenterGetJiraIssuesByQueryOutputSchema
>;
export type jiraDataCenterGetJiraIssuesByQueryFunction = ActionFunction<
  jiraDataCenterGetJiraIssuesByQueryParamsType,
  AuthParamsType,
  jiraDataCenterGetJiraIssuesByQueryOutputType
>;

export const jiraDataCenterLinkJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe('The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue.'),
  outwardIssueKey: z
    .string()
    .describe('The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue.'),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraDataCenterLinkJiraIssuesParamsType = z.infer<typeof jiraDataCenterLinkJiraIssuesParamsSchema>;

export const jiraDataCenterLinkJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link was successfully created"),
  error: z.string().describe("Error message if the link creation failed (only present if success is false)").optional(),
});

export type jiraDataCenterLinkJiraIssuesOutputType = z.infer<typeof jiraDataCenterLinkJiraIssuesOutputSchema>;
export type jiraDataCenterLinkJiraIssuesFunction = ActionFunction<
  jiraDataCenterLinkJiraIssuesParamsType,
  AuthParamsType,
  jiraDataCenterLinkJiraIssuesOutputType
>;

export const jiraDataCenterLinkAndAssignJiraIssuesParamsSchema = z.object({
  inwardIssueKey: z
    .string()
    .describe(
      'The issue key for the inward issue of the link (e.g. "PROJ-123"). This is the source issue that will be assigned the reporter.',
    ),
  outwardIssueKey: z
    .string()
    .describe(
      'The issue key for the outward issue of the link (e.g. "PROJ-456"). This is the destination issue whose reporter will be assigned.',
    ),
  linkTypeName: z
    .string()
    .describe('The name of the link type (e.g. "Blocks", "Cloners", "Duplicate", "Relates", "Split", etc.)'),
  comment: z
    .string()
    .describe(
      "An optional comment to add to the inward (source) issue when creating the link, as Markdown-formatted text. On Jira Cloud it is converted to Atlassian Document Format. On Jira Data Center it is sent unchanged and rendered as Jira wiki markup, which is not Markdown: *text* is bold there rather than italic.",
    )
    .optional(),
});

export type jiraDataCenterLinkAndAssignJiraIssuesParamsType = z.infer<
  typeof jiraDataCenterLinkAndAssignJiraIssuesParamsSchema
>;

export const jiraDataCenterLinkAndAssignJiraIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue link and assignment were both successfully completed"),
  linkSuccess: z.boolean().describe("Whether the issue link was successfully created").optional(),
  assignSuccess: z.boolean().describe("Whether the reporter was successfully assigned to the inward issue").optional(),
  assignedReporter: z.string().describe("The account ID or username of the reporter that was assigned").optional(),
  error: z.string().describe("Error message if the operation failed (only present if success is false)").optional(),
});

export type jiraDataCenterLinkAndAssignJiraIssuesOutputType = z.infer<
  typeof jiraDataCenterLinkAndAssignJiraIssuesOutputSchema
>;
export type jiraDataCenterLinkAndAssignJiraIssuesFunction = ActionFunction<
  jiraDataCenterLinkAndAssignJiraIssuesParamsType,
  AuthParamsType,
  jiraDataCenterLinkAndAssignJiraIssuesOutputType
>;

export const googlemapsValidateAddressParamsSchema = z.object({
  regionCode: z.string().describe("The country of the address being verified."),
  locality: z.string().describe("The locality of the address being verified. This is likely a city."),
  postalCode: z.string().describe("The postal code of the address being verified."),
  addressLines: z
    .array(z.string())
    .describe("A list of lines of the address. These should be in order as they would appear on an envelope."),
  addressType: z.enum(["residential", "business", "poBox"]).describe("The type of address being validated.").optional(),
  allowFuzzyMatches: z
    .boolean()
    .describe("Whether to allow fuzzy matches in the address validation by inferring components.")
    .optional(),
});

export type googlemapsValidateAddressParamsType = z.infer<typeof googlemapsValidateAddressParamsSchema>;

export const googlemapsValidateAddressOutputSchema = z.object({
  valid: z.boolean().describe("Whether the address is valid."),
  formattedAddress: z.string().describe("The standardized formatted address.").optional(),
  addressComponents: z
    .array(
      z.object({
        componentName: z.string().describe("The name of the address component.").optional(),
        componentType: z
          .array(z.string())
          .describe("The types associated with this component (e.g., street_number, route).")
          .optional(),
      }),
    )
    .describe("Components of the address, such as street number and route.")
    .optional(),
  missingComponentTypes: z.array(z.string()).describe("List of components missing in the input address.").optional(),
  unresolvedTokens: z.array(z.string()).describe("Unrecognized parts of the address.").optional(),
  geocode: z
    .object({
      location: z
        .object({
          latitude: z.coerce.number().describe("The latitude of the address.").optional(),
          longitude: z.coerce.number().describe("The longitude of the address.").optional(),
        })
        .optional(),
      plusCode: z
        .object({
          globalCode: z.string().describe("The global Plus Code.").optional(),
          compoundCode: z.string().describe("The compound Plus Code.").optional(),
        })
        .describe("The Plus Code for the address.")
        .optional(),
      bounds: z
        .object({
          northeast: z
            .object({ latitude: z.coerce.number().optional(), longitude: z.coerce.number().optional() })
            .optional(),
          southwest: z
            .object({ latitude: z.coerce.number().optional(), longitude: z.coerce.number().optional() })
            .optional(),
        })
        .describe("The viewport bounds for the address.")
        .optional(),
    })
    .describe("Geocode data for the address.")
    .optional(),
  uspsData: z
    .object({
      standardizedAddress: z.object({}).catchall(z.any()).describe("The standardized USPS address.").optional(),
      deliveryPointValidation: z.string().describe("The USPS delivery point validation status.").optional(),
      uspsAddressPrecision: z.string().describe("The level of precision for the USPS address.").optional(),
    })
    .describe("USPS-specific validation details.")
    .optional(),
});

export type googlemapsValidateAddressOutputType = z.infer<typeof googlemapsValidateAddressOutputSchema>;
export type googlemapsValidateAddressFunction = ActionFunction<
  googlemapsValidateAddressParamsType,
  AuthParamsType,
  googlemapsValidateAddressOutputType
>;

export const googlemapsNearbysearchRestaurantsParamsSchema = z.object({
  latitude: z.coerce.number().describe("The latitude of the location to search nearby"),
  longitude: z.coerce.number().describe("The longitude of the location to search nearby"),
});

export type googlemapsNearbysearchRestaurantsParamsType = z.infer<typeof googlemapsNearbysearchRestaurantsParamsSchema>;

export const googlemapsNearbysearchRestaurantsOutputSchema = z.object({
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the place").optional(),
        address: z.string().describe("The address of the place").optional(),
        rating: z.coerce.number().describe("The rating of the place").optional(),
        priceLevel: z.string().describe("The price level of the place").optional(),
        openingHours: z.string().describe("The opening hours of the place").optional(),
        primaryType: z.string().describe("The primary type of the place").optional(),
        editorialSummary: z.string().describe("The editorial summary of the place").optional(),
        websiteUri: z.string().describe("The website URI of the place").optional(),
      }),
    )
    .describe("The results of the nearby search"),
});

export type googlemapsNearbysearchRestaurantsOutputType = z.infer<typeof googlemapsNearbysearchRestaurantsOutputSchema>;
export type googlemapsNearbysearchRestaurantsFunction = ActionFunction<
  googlemapsNearbysearchRestaurantsParamsType,
  AuthParamsType,
  googlemapsNearbysearchRestaurantsOutputType
>;

export const bingGetTopNSearchResultUrlsParamsSchema = z.object({
  query: z.string().describe("The query to search for"),
  count: z.coerce.number().describe("The number of results to return. Default is 5.").optional(),
  site: z
    .string()
    .describe(
      "The site to restrict the search to (by inserting site:<site.com> in the query). Examples include openai.com, github.com",
    )
    .optional(),
});

export type bingGetTopNSearchResultUrlsParamsType = z.infer<typeof bingGetTopNSearchResultUrlsParamsSchema>;

export const bingGetTopNSearchResultUrlsOutputSchema = z.object({
  results: z
    .array(
      z.object({
        name: z.string().describe("The name or title of the search result").optional(),
        url: z.string().describe("The URL of the search result").optional(),
      }),
    )
    .describe("The top search result objects"),
});

export type bingGetTopNSearchResultUrlsOutputType = z.infer<typeof bingGetTopNSearchResultUrlsOutputSchema>;
export type bingGetTopNSearchResultUrlsFunction = ActionFunction<
  bingGetTopNSearchResultUrlsParamsType,
  AuthParamsType,
  bingGetTopNSearchResultUrlsOutputType
>;

export const zendeskCreateZendeskTicketParamsSchema = z.object({
  subject: z.string().describe("The subject of the ticket"),
  body: z.string().describe("The body of the ticket").optional(),
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  groupId: z.coerce.number().describe("The ID of the group to assign the ticket to").optional(),
});

export type zendeskCreateZendeskTicketParamsType = z.infer<typeof zendeskCreateZendeskTicketParamsSchema>;

export const zendeskCreateZendeskTicketOutputSchema = z.object({
  ticketId: z.string().describe("The ID of the ticket created"),
  ticketUrl: z.string().describe("The URL of the ticket created").optional(),
});

export type zendeskCreateZendeskTicketOutputType = z.infer<typeof zendeskCreateZendeskTicketOutputSchema>;
export type zendeskCreateZendeskTicketFunction = ActionFunction<
  zendeskCreateZendeskTicketParamsType,
  AuthParamsType,
  zendeskCreateZendeskTicketOutputType
>;

export const zendeskListZendeskTicketsParamsSchema = z.object({
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  status: z
    .enum(["new", "open", "pending", "hold", "solved", "closed"])
    .describe("Filter tickets by status (new, open, pending, hold, solved, closed)")
    .optional(),
  limit: z.coerce
    .number()
    .int()
    .gte(1)
    .lte(50)
    .describe("Number of compact ticket records to return per page (optional, defaults to 20, maximum 50)")
    .optional(),
  page: z.coerce
    .number()
    .int()
    .gte(1)
    .describe(
      "Offset page number to retrieve (optional, defaults to 1). Pass next_page from a previous response to continue.",
    )
    .optional(),
});

export type zendeskListZendeskTicketsParamsType = z.infer<typeof zendeskListZendeskTicketsParamsSchema>;

export const zendeskListZendeskTicketsOutputSchema = z.object({
  tickets: z
    .array(
      z.object({
        id: z.coerce.number().int().describe("Zendesk ticket ID"),
        subject: z.string().nullable().describe("Ticket subject").optional(),
        status: z.string().nullable().describe("Ticket status category").optional(),
        type: z.string().nullable().describe("Ticket type such as question, incident, problem, or task").optional(),
        priority: z.string().nullable().describe("Ticket priority").optional(),
        created_at: z.string().nullable().describe("Ticket creation timestamp").optional(),
        updated_at: z.string().nullable().describe("Ticket update timestamp").optional(),
        description_excerpt: z.string().describe("Up to the first 1,000 characters of the ticket description"),
        description_truncated: z
          .boolean()
          .describe("Whether the full ticket description is longer than description_excerpt"),
      }),
    )
    .describe("Small ticket records for choosing which IDs to fetch with getTicketDetails"),
  count: z.coerce.number().describe("Total number of tickets reported by Zendesk for the list query"),
  returned_count: z.coerce.number().describe("Number of compact ticket records returned in this response"),
  has_more: z.boolean().describe("Whether another page of tickets is available"),
  next_page: z.coerce.number().int().describe("Page number to pass on the next call when has_more is true").optional(),
});

export type zendeskListZendeskTicketsOutputType = z.infer<typeof zendeskListZendeskTicketsOutputSchema>;
export type zendeskListZendeskTicketsFunction = ActionFunction<
  zendeskListZendeskTicketsParamsType,
  AuthParamsType,
  zendeskListZendeskTicketsOutputType
>;

export const zendeskGetTicketDetailsParamsSchema = z.object({
  ticketId: z.string().describe("The ID of the ticket"),
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
});

export type zendeskGetTicketDetailsParamsType = z.infer<typeof zendeskGetTicketDetailsParamsSchema>;

export const zendeskGetTicketDetailsOutputSchema = z.object({
  ticket: z.object({}).catchall(z.any()).describe("The details of the ticket"),
});

export type zendeskGetTicketDetailsOutputType = z.infer<typeof zendeskGetTicketDetailsOutputSchema>;
export type zendeskGetTicketDetailsFunction = ActionFunction<
  zendeskGetTicketDetailsParamsType,
  AuthParamsType,
  zendeskGetTicketDetailsOutputType
>;

export const zendeskUpdateTicketStatusParamsSchema = z.object({
  ticketId: z.string().describe("The ID of the ticket to update"),
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  status: z
    .string()
    .describe(
      'The state of the ticket. If your account has activated custom ticket statuses, this is the ticket\'s status category. Allowed values are "new", "open", "pending", "hold", "solved", or "closed".',
    ),
});

export type zendeskUpdateTicketStatusParamsType = z.infer<typeof zendeskUpdateTicketStatusParamsSchema>;

export const zendeskUpdateTicketStatusOutputSchema = z.void();

export type zendeskUpdateTicketStatusOutputType = z.infer<typeof zendeskUpdateTicketStatusOutputSchema>;
export type zendeskUpdateTicketStatusFunction = ActionFunction<
  zendeskUpdateTicketStatusParamsType,
  AuthParamsType,
  zendeskUpdateTicketStatusOutputType
>;

export const zendeskAddCommentToTicketParamsSchema = z.object({
  ticketId: z.string().describe("The ID of the ticket to update"),
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  body: z.string().describe("The body of the comment"),
  public: z.boolean().describe("Whether the comment should be public (defaults to true)").optional(),
});

export type zendeskAddCommentToTicketParamsType = z.infer<typeof zendeskAddCommentToTicketParamsSchema>;

export const zendeskAddCommentToTicketOutputSchema = z.object({
  success: z.boolean().describe("Whether the comment was successfully added"),
  ticketUrl: z.string().describe("The URL to view the ticket").optional(),
});

export type zendeskAddCommentToTicketOutputType = z.infer<typeof zendeskAddCommentToTicketOutputSchema>;
export type zendeskAddCommentToTicketFunction = ActionFunction<
  zendeskAddCommentToTicketParamsType,
  AuthParamsType,
  zendeskAddCommentToTicketOutputType
>;

export const zendeskAssignTicketParamsSchema = z.object({
  ticketId: z.string().describe("The ID of the ticket to update"),
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  assigneeEmail: z.string().describe("The email address of the agent to assign the ticket to"),
});

export type zendeskAssignTicketParamsType = z.infer<typeof zendeskAssignTicketParamsSchema>;

export const zendeskAssignTicketOutputSchema = z.void();

export type zendeskAssignTicketOutputType = z.infer<typeof zendeskAssignTicketOutputSchema>;
export type zendeskAssignTicketFunction = ActionFunction<
  zendeskAssignTicketParamsType,
  AuthParamsType,
  zendeskAssignTicketOutputType
>;

export const zendeskSearchZendeskByQueryParamsSchema = z.object({
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  query: z
    .string()
    .describe(
      'Search query string that can include filters like status, priority, tags, assignee, etc. Examples - status:open, priority:high, tags:bug, assignee:user@example.com, or combination like "status:open priority:high"',
    ),
  objectType: z
    .enum(["ticket", "user", "organization", "group"])
    .describe("The type of Zendesk object to search (defaults to ticket)")
    .optional(),
  limit: z.coerce.number().describe("Maximum number of objects to return (optional, defaults to 100)").optional(),
});

export type zendeskSearchZendeskByQueryParamsType = z.infer<typeof zendeskSearchZendeskByQueryParamsSchema>;

export const zendeskSearchZendeskByQueryOutputSchema = z.object({
  results: z.array(z.object({}).catchall(z.any())).describe("List of objects matching the query"),
  count: z.coerce.number().describe("Number of objects found"),
});

export type zendeskSearchZendeskByQueryOutputType = z.infer<typeof zendeskSearchZendeskByQueryOutputSchema>;
export type zendeskSearchZendeskByQueryFunction = ActionFunction<
  zendeskSearchZendeskByQueryParamsType,
  AuthParamsType,
  zendeskSearchZendeskByQueryOutputType
>;

export const zendeskSearchZendeskTicketsByQueryParamsSchema = z.object({
  subdomain: z
    .string()
    .regex(new RegExp("^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"))
    .describe("The hostname-label subdomain of the Zendesk account, without a protocol, path, or .zendesk.com suffix"),
  query: z
    .string()
    .describe(
      'Search query string that can include filters like status, priority, tags, assignee, etc. Examples - status:open, priority:high, tags:bug, assignee:user@example.com, or combination like "status:open priority:high". The search is always restricted to tickets, so any type filter in the query is ignored.',
    ),
  limit: z.coerce
    .number()
    .int()
    .gte(1)
    .lte(50)
    .describe("Number of compact ticket records to return per page (optional, defaults to 20, maximum 50)")
    .optional(),
  page: z.coerce
    .number()
    .int()
    .gte(1)
    .describe(
      "Offset page number to retrieve (optional, defaults to 1). Pass next_page from a previous response to continue.",
    )
    .optional(),
});

export type zendeskSearchZendeskTicketsByQueryParamsType = z.infer<
  typeof zendeskSearchZendeskTicketsByQueryParamsSchema
>;

export const zendeskSearchZendeskTicketsByQueryOutputSchema = z.object({
  results: z
    .array(
      z.object({
        id: z.coerce.number().int().describe("Zendesk ticket ID"),
        subject: z.string().nullable().describe("Ticket subject").optional(),
        status: z.string().nullable().describe("Ticket status category").optional(),
        type: z.string().nullable().describe("Ticket type such as question, incident, problem, or task").optional(),
        priority: z.string().nullable().describe("Ticket priority").optional(),
        created_at: z.string().nullable().describe("Ticket creation timestamp").optional(),
        updated_at: z.string().nullable().describe("Ticket update timestamp").optional(),
        description_excerpt: z.string().describe("Up to the first 1,000 characters of the ticket description"),
        description_truncated: z
          .boolean()
          .describe("Whether the full ticket description is longer than description_excerpt"),
      }),
    )
    .describe("Small ticket records for choosing which IDs to fetch with getTicketDetails"),
  count: z.coerce.number().describe("Total number of matching tickets reported by Zendesk"),
  returned_count: z.coerce.number().describe("Number of compact ticket records returned in this response"),
  has_more: z.boolean().describe("Whether another page of matching tickets is available"),
  next_page: z.coerce.number().int().describe("Page number to pass on the next call when has_more is true").optional(),
});

export type zendeskSearchZendeskTicketsByQueryOutputType = z.infer<
  typeof zendeskSearchZendeskTicketsByQueryOutputSchema
>;
export type zendeskSearchZendeskTicketsByQueryFunction = ActionFunction<
  zendeskSearchZendeskTicketsByQueryParamsType,
  AuthParamsType,
  zendeskSearchZendeskTicketsByQueryOutputType
>;

export const linkedinCreateShareLinkedinPostUrlParamsSchema = z.object({
  text: z.string().describe("The text for the linkedin post").optional(),
  url: z.string().describe("The url for the linkedin post").optional(),
});

export type linkedinCreateShareLinkedinPostUrlParamsType = z.infer<
  typeof linkedinCreateShareLinkedinPostUrlParamsSchema
>;

export const linkedinCreateShareLinkedinPostUrlOutputSchema = z.object({
  linkedinUrl: z.string().describe("The share post linkedin URL"),
});

export type linkedinCreateShareLinkedinPostUrlOutputType = z.infer<
  typeof linkedinCreateShareLinkedinPostUrlOutputSchema
>;
export type linkedinCreateShareLinkedinPostUrlFunction = ActionFunction<
  linkedinCreateShareLinkedinPostUrlParamsType,
  AuthParamsType,
  linkedinCreateShareLinkedinPostUrlOutputType
>;

export const xCreateShareXPostUrlParamsSchema = z.object({
  text: z.string().describe("The text for the X(formerly twitter) post"),
  url: z.string().describe("The url for the X(formerly twitter) post").optional(),
  hashtag: z.array(z.string()).describe("List of hashtags to include in the X post").optional(),
  via: z.string().describe("The twitter username to associate with the tweet").optional(),
  inReplyTo: z.string().describe("The tweet ID to reply to").optional(),
});

export type xCreateShareXPostUrlParamsType = z.infer<typeof xCreateShareXPostUrlParamsSchema>;

export const xCreateShareXPostUrlOutputSchema = z.object({
  xUrl: z.string().describe("The share post X(formerly twitter) URL"),
});

export type xCreateShareXPostUrlOutputType = z.infer<typeof xCreateShareXPostUrlOutputSchema>;
export type xCreateShareXPostUrlFunction = ActionFunction<
  xCreateShareXPostUrlParamsType,
  AuthParamsType,
  xCreateShareXPostUrlOutputType
>;

export const mongoInsertMongoDocParamsSchema = z.object({
  databaseName: z.string().describe("Database to connect to"),
  collectionName: z.string().describe("Collection to insert the document into"),
  document: z.object({}).catchall(z.any()).describe("The document to insert"),
});

export type mongoInsertMongoDocParamsType = z.infer<typeof mongoInsertMongoDocParamsSchema>;

export const mongoInsertMongoDocOutputSchema = z.object({
  objectId: z.string().describe("The new ID of the document inserted"),
});

export type mongoInsertMongoDocOutputType = z.infer<typeof mongoInsertMongoDocOutputSchema>;
export type mongoInsertMongoDocFunction = ActionFunction<
  mongoInsertMongoDocParamsType,
  AuthParamsType,
  mongoInsertMongoDocOutputType
>;

export const snowflakeGetRowByFieldValueParamsSchema = z.object({
  databaseName: z.string().describe("The name of the database to query").optional(),
  tableName: z.string().describe("The name of the table to query"),
  fieldName: z.string().describe("The name of the field to query"),
  fieldValue: z.string().describe("The value of the field to query"),
  accountName: z.string().describe("The name of the Snowflake account").optional(),
  warehouse: z.string().describe("The warehouse to use").optional(),
});

export type snowflakeGetRowByFieldValueParamsType = z.infer<typeof snowflakeGetRowByFieldValueParamsSchema>;

export const snowflakeGetRowByFieldValueOutputSchema = z.object({
  row: z
    .object({
      id: z.string().describe("The ID of the row").optional(),
      rowContents: z.object({}).catchall(z.any()).describe("The contents of the row").optional(),
    })
    .describe("The row from the Snowflake table"),
});

export type snowflakeGetRowByFieldValueOutputType = z.infer<typeof snowflakeGetRowByFieldValueOutputSchema>;
export type snowflakeGetRowByFieldValueFunction = ActionFunction<
  snowflakeGetRowByFieldValueParamsType,
  AuthParamsType,
  snowflakeGetRowByFieldValueOutputType
>;

export const snowflakeRunSnowflakeQueryParamsSchema = z.object({
  databaseName: z.string().describe("The name of the database to query"),
  warehouse: z.string().describe("The warehouse to use for executing the query"),
  role: z.string().describe("The snowflake role to use for executing the query").optional(),
  query: z.string().describe("The SQL query to execute"),
  accountName: z.string().describe("The name of the Snowflake account"),
  username: z.string().describe("The username of the Snowflake Credential (optional)").optional(),
  outputFormat: z.enum(["json", "csv"]).describe("The format of the output").optional(),
  limit: z.coerce.number().describe("A limit on the number of rows to return").optional(),
  codeInterpreterLimit: z.coerce
    .number()
    .describe(
      "A minimum number of rows required to pass to code interpreter for analysis and image generation (if enabled)",
    )
    .optional(),
  codeInterpreterImageGenLimit: z.coerce
    .number()
    .describe("A minimum number of rows required to pass to code interpreter for image generation only (if enabled)")
    .optional(),
});

export type snowflakeRunSnowflakeQueryParamsType = z.infer<typeof snowflakeRunSnowflakeQueryParamsSchema>;

export const snowflakeRunSnowflakeQueryOutputSchema = z.object({
  format: z.enum(["json", "csv"]).describe("The format of the output"),
  content: z.string().describe("The content of the query result (json)"),
  rowCount: z.coerce.number().describe("The number of rows returned by the query"),
  error: z.string().describe("The error that occurred if the query results failed or were limited").optional(),
});

export type snowflakeRunSnowflakeQueryOutputType = z.infer<typeof snowflakeRunSnowflakeQueryOutputSchema>;
export type snowflakeRunSnowflakeQueryFunction = ActionFunction<
  snowflakeRunSnowflakeQueryParamsType,
  AuthParamsType,
  snowflakeRunSnowflakeQueryOutputType
>;

export const openstreetmapGetLatitudeLongitudeFromLocationParamsSchema = z.object({
  location: z.string().describe("The location to get the latitude and longitude of"),
});

export type openstreetmapGetLatitudeLongitudeFromLocationParamsType = z.infer<
  typeof openstreetmapGetLatitudeLongitudeFromLocationParamsSchema
>;

export const openstreetmapGetLatitudeLongitudeFromLocationOutputSchema = z.object({
  results: z
    .array(
      z.object({
        latitude: z.coerce.number().describe("The latitude of the location"),
        longitude: z.coerce.number().describe("The longitude of the location"),
        display_name: z.string().describe("The display name of the location"),
      }),
    )
    .describe("The results of the query")
    .optional(),
});

export type openstreetmapGetLatitudeLongitudeFromLocationOutputType = z.infer<
  typeof openstreetmapGetLatitudeLongitudeFromLocationOutputSchema
>;
export type openstreetmapGetLatitudeLongitudeFromLocationFunction = ActionFunction<
  openstreetmapGetLatitudeLongitudeFromLocationParamsType,
  AuthParamsType,
  openstreetmapGetLatitudeLongitudeFromLocationOutputType
>;

export const nwsGetForecastForLocationParamsSchema = z.object({
  latitude: z.coerce.number().describe("The latitude of the location"),
  longitude: z.coerce.number().describe("The longitude of the location"),
  isoDate: z.string().describe("The date to get the forecast for, in ISO datetime format"),
});

export type nwsGetForecastForLocationParamsType = z.infer<typeof nwsGetForecastForLocationParamsSchema>;

export const nwsGetForecastForLocationOutputSchema = z.object({
  result: z
    .object({
      temperature: z.coerce.number().describe("The temperature at the location"),
      temperatureUnit: z.string().describe("The unit of temperature"),
      forecast: z.string().describe("The forecast for the location"),
    })
    .optional(),
});

export type nwsGetForecastForLocationOutputType = z.infer<typeof nwsGetForecastForLocationOutputSchema>;
export type nwsGetForecastForLocationFunction = ActionFunction<
  nwsGetForecastForLocationParamsType,
  AuthParamsType,
  nwsGetForecastForLocationOutputType
>;

export const firecrawlDeepResearchParamsSchema = z.object({
  maxDepth: z.coerce
    .number()
    .describe("Deprecated. Accepted for saved inputs but not enforced by Firecrawl Agent.")
    .optional(),
  timeLimit: z.coerce
    .number()
    .describe("Deprecated. Local timeout in seconds, capped at 180. Defaults to 180.")
    .optional(),
  maxUrls: z.coerce
    .number()
    .describe("Deprecated. Accepted for saved inputs but not enforced by Firecrawl Agent.")
    .optional(),
  query: z.string().describe("The query to search for"),
});

export type firecrawlDeepResearchParamsType = z.infer<typeof firecrawlDeepResearchParamsSchema>;

export const firecrawlDeepResearchOutputSchema = z.object({
  finalAnalysis: z.string().describe("The content of the research"),
  sources: z
    .array(
      z.object({
        url: z.string().describe("The URL of the source"),
        title: z.string().describe("The title of the source"),
        description: z.string().describe("The description of the source").optional(),
      }),
    )
    .describe("The sources of the research"),
});

export type firecrawlDeepResearchOutputType = z.infer<typeof firecrawlDeepResearchOutputSchema>;
export type firecrawlDeepResearchFunction = ActionFunction<
  firecrawlDeepResearchParamsType,
  AuthParamsType,
  firecrawlDeepResearchOutputType
>;

export const firecrawlScrapeUrlParamsSchema = z.object({
  url: z.string().describe("The URL to scrape"),
  waitMs: z.coerce.number().gte(0).describe("Optional wait time in milliseconds before scraping the page").optional(),
  onlyMainContent: z
    .boolean()
    .describe("Extract only the main content of the page, excluding headers, footers, and navigation")
    .optional(),
  formats: z
    .array(z.enum(["html", "screenshot", "markdown", "rawHtml", "links", "changeTracking"]))
    .describe("Array of formats to return")
    .optional(),
});

export type firecrawlScrapeUrlParamsType = z.infer<typeof firecrawlScrapeUrlParamsSchema>;

export const firecrawlScrapeUrlOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the result"),
        url: z.string().describe("The URL of the result"),
        contents: z.string().describe("The content of the URL"),
      }),
    )
    .describe("The results of the scrape")
    .optional(),
});

export type firecrawlScrapeUrlOutputType = z.infer<typeof firecrawlScrapeUrlOutputSchema>;
export type firecrawlScrapeUrlFunction = ActionFunction<
  firecrawlScrapeUrlParamsType,
  AuthParamsType,
  firecrawlScrapeUrlOutputType
>;

export const firecrawlSearchAndScrapeParamsSchema = z.object({
  query: z.string().describe("The query to search for"),
  count: z.coerce.number().describe("The number of results to return. Default is 5.").optional(),
  site: z
    .string()
    .describe(
      "The site to restrict the search to (by inserting site:<site.com> in the query). Examples include openai.com, github.com",
    )
    .optional(),
});

export type firecrawlSearchAndScrapeParamsType = z.infer<typeof firecrawlSearchAndScrapeParamsSchema>;

export const firecrawlSearchAndScrapeOutputSchema = z.object({
  results: z
    .array(
      z.object({
        url: z.string().describe("The URL of the result"),
        title: z.string().describe("The title of the result"),
        contents: z.string().describe("The contents of the result"),
      }),
    )
    .describe("The results of the search"),
});

export type firecrawlSearchAndScrapeOutputType = z.infer<typeof firecrawlSearchAndScrapeOutputSchema>;
export type firecrawlSearchAndScrapeFunction = ActionFunction<
  firecrawlSearchAndScrapeParamsType,
  AuthParamsType,
  firecrawlSearchAndScrapeOutputType
>;

export const firecrawlGetTopNSearchResultUrlsParamsSchema = z.object({
  query: z.string().describe("The query to search for"),
  count: z.coerce.number().describe("The number of results to return. Default is 5.").optional(),
  site: z
    .string()
    .describe(
      "The site to restrict the search to (by inserting site:<site.com> in the query). Examples include openai.com, github.com",
    )
    .optional(),
});

export type firecrawlGetTopNSearchResultUrlsParamsType = z.infer<typeof firecrawlGetTopNSearchResultUrlsParamsSchema>;

export const firecrawlGetTopNSearchResultUrlsOutputSchema = z.object({
  results: z
    .array(
      z.object({
        name: z.string().describe("The name or title of the search result").optional(),
        url: z.string().describe("The URL of the search result").optional(),
      }),
    )
    .describe("The top five search result objects"),
});

export type firecrawlGetTopNSearchResultUrlsOutputType = z.infer<typeof firecrawlGetTopNSearchResultUrlsOutputSchema>;
export type firecrawlGetTopNSearchResultUrlsFunction = ActionFunction<
  firecrawlGetTopNSearchResultUrlsParamsType,
  AuthParamsType,
  firecrawlGetTopNSearchResultUrlsOutputType
>;

export const firecrawlScrapeTweetDataWithNitterParamsSchema = z.object({
  tweetUrl: z.string().describe("The url for the X(formerly twitter) post"),
});

export type firecrawlScrapeTweetDataWithNitterParamsType = z.infer<
  typeof firecrawlScrapeTweetDataWithNitterParamsSchema
>;

export const firecrawlScrapeTweetDataWithNitterOutputSchema = z.object({
  text: z.string().describe("The text in the tweet URL"),
});

export type firecrawlScrapeTweetDataWithNitterOutputType = z.infer<
  typeof firecrawlScrapeTweetDataWithNitterOutputSchema
>;
export type firecrawlScrapeTweetDataWithNitterFunction = ActionFunction<
  firecrawlScrapeTweetDataWithNitterParamsType,
  AuthParamsType,
  firecrawlScrapeTweetDataWithNitterOutputType
>;

export const resendSendEmailParamsSchema = z.object({
  to: z.array(z.string()).describe("The email address(es) to send the email to"),
  subject: z.string().describe("The subject of the email"),
  content: z.string().describe("The content of the email"),
});

export type resendSendEmailParamsType = z.infer<typeof resendSendEmailParamsSchema>;

export const resendSendEmailOutputSchema = z.object({
  success: z.boolean().describe("Whether the email was sent successfully"),
  error: z.string().describe("The error that occurred if the email was not sent successfully").optional(),
});

export type resendSendEmailOutputType = z.infer<typeof resendSendEmailOutputSchema>;
export type resendSendEmailFunction = ActionFunction<
  resendSendEmailParamsType,
  AuthParamsType,
  resendSendEmailOutputType
>;

export const resendSendEmailHtmlParamsSchema = z.object({
  to: z.array(z.string()).describe("The email address(es) to send the email to"),
  subject: z.string().describe("The subject of the email"),
  content: z.string().describe("The HTML content of the email to be sent"),
});

export type resendSendEmailHtmlParamsType = z.infer<typeof resendSendEmailHtmlParamsSchema>;

export const resendSendEmailHtmlOutputSchema = z.object({
  success: z.boolean().describe("Whether the email was sent successfully"),
  error: z.string().describe("The error that occurred if the email was not sent successfully").optional(),
});

export type resendSendEmailHtmlOutputType = z.infer<typeof resendSendEmailHtmlOutputSchema>;
export type resendSendEmailHtmlFunction = ActionFunction<
  resendSendEmailHtmlParamsType,
  AuthParamsType,
  resendSendEmailHtmlOutputType
>;

export const googleOauthCreateNewGoogleDocParamsSchema = z.object({
  title: z.string().describe("The title of the new Google Doc"),
  content: z.string().describe("The content to add to the new Google Doc").optional(),
  usesHtml: z
    .boolean()
    .describe("Whether to interpret the content as HTML. Deprecated in favor of contentFormat.")
    .optional(),
  contentFormat: z
    .enum(["plain", "markdown", "html"])
    .describe("How to interpret the content param. Defaults to plain. When set, takes precedence over usesHtml.")
    .optional(),
});

export type googleOauthCreateNewGoogleDocParamsType = z.infer<typeof googleOauthCreateNewGoogleDocParamsSchema>;

export const googleOauthCreateNewGoogleDocOutputSchema = z.object({
  documentId: z.string().describe("The ID of the created Google Doc"),
  documentUrl: z.string().describe("The URL to access the created Google Doc").optional(),
});

export type googleOauthCreateNewGoogleDocOutputType = z.infer<typeof googleOauthCreateNewGoogleDocOutputSchema>;
export type googleOauthCreateNewGoogleDocFunction = ActionFunction<
  googleOauthCreateNewGoogleDocParamsType,
  AuthParamsType,
  googleOauthCreateNewGoogleDocOutputType
>;

export const googleOauthAddTextToTopOfDocParamsSchema = z.object({
  documentId: z.string().describe("The ID of the Google Doc to update"),
  text: z.string().describe("The text to insert at the beginning of the document"),
  contentFormat: z
    .enum(["plain", "markdown", "html"])
    .describe("How to interpret the text param. Defaults to plain.")
    .optional(),
});

export type googleOauthAddTextToTopOfDocParamsType = z.infer<typeof googleOauthAddTextToTopOfDocParamsSchema>;

export const googleOauthAddTextToTopOfDocOutputSchema = z.object({
  success: z.boolean().describe("Whether the document was updated successfully"),
  documentId: z.string().describe("The ID of the updated Google Doc").optional(),
  documentUrl: z.string().describe("The URL to access the updated Google Doc").optional(),
  error: z.string().describe("The error message if the update failed").optional(),
});

export type googleOauthAddTextToTopOfDocOutputType = z.infer<typeof googleOauthAddTextToTopOfDocOutputSchema>;
export type googleOauthAddTextToTopOfDocFunction = ActionFunction<
  googleOauthAddTextToTopOfDocParamsType,
  AuthParamsType,
  googleOauthAddTextToTopOfDocOutputType
>;

export const googleOauthUpdateDocParamsSchema = z.object({
  documentId: z.string().describe("The ID of the Google Doc to update"),
  requests: z
    .array(
      z
        .object({})
        .catchall(z.any())
        .and(
          z.any().superRefine((x, ctx) => {
            const schemas = [
              z.object({
                replaceAllText: z
                  .object({
                    replaceText: z.string().describe("The text that will replace the matched text"),
                    containsText: z
                      .object({
                        text: z.string().describe("The text to search for in the document"),
                        matchCase: z.boolean().describe("Whether the search should be case sensitive").optional(),
                      })
                      .describe("The text to search for"),
                  })
                  .describe("Replaces all instances of text matching a criteria"),
              }),
              z.object({
                insertText: z
                  .object({
                    text: z.string().describe("The text to insert"),
                    location: z
                      .object({
                        index: z.coerce
                          .number()
                          .describe("The zero-based index in the document where to insert the text"),
                      })
                      .describe("The location where the text will be inserted"),
                  })
                  .describe("Inserts text at a specific location"),
              }),
              z.object({
                updateTextStyle: z
                  .object({
                    textStyle: z
                      .object({
                        backgroundColor: z
                          .object({})
                          .catchall(z.any())
                          .describe("The background color of the text")
                          .optional(),
                        baselineOffset: z
                          .enum(["BASELINE_OFFSET_UNSPECIFIED", "NONE", "SUPERSCRIPT", "SUBSCRIPT"])
                          .describe("The text's vertical offset from its normal position")
                          .optional(),
                        bold: z.boolean().describe("Whether the text is bold").optional(),
                        fontSize: z
                          .object({
                            magnitude: z.coerce.number().describe("The font size in points").optional(),
                            unit: z.string().describe("The units for the font size").optional(),
                          })
                          .describe("The size of the text's font")
                          .optional(),
                        foregroundColor: z
                          .object({})
                          .catchall(z.any())
                          .describe("The foreground color of the text")
                          .optional(),
                        italic: z.boolean().describe("Whether the text is italicized").optional(),
                        link: z
                          .object({ url: z.string().describe("The URL of the link").optional() })
                          .describe("The hyperlink destination of the text")
                          .optional(),
                        strikethrough: z.boolean().describe("Whether the text is struck through").optional(),
                        underline: z.boolean().describe("Whether the text is underlined").optional(),
                        weightedFontFamily: z
                          .object({
                            fontFamily: z.string().describe("The font family of the text").optional(),
                            weight: z.coerce.number().describe("The weight of the font").optional(),
                          })
                          .describe("The font family and weight of the text")
                          .optional(),
                      })
                      .describe("The styles to set on the text"),
                    fields: z.string().describe("The fields that should be updated"),
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range of text to style")
                      .optional(),
                  })
                  .describe("Updates the styling of text"),
              }),
              z.object({
                deleteContentRange: z
                  .object({
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range of content to delete"),
                  })
                  .describe("Deletes content between two structural locations"),
              }),
              z.object({
                insertTableRow: z
                  .object({
                    tableCellLocation: z
                      .object({
                        tableStartLocation: z
                          .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                          .describe("The location where the table starts"),
                        rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                        columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                      })
                      .describe("The location where the table row will be inserted"),
                    insertBelow: z.boolean().describe("Whether to insert the row below the reference row"),
                  })
                  .describe("Inserts a new table row"),
              }),
              z.object({
                insertTableColumn: z
                  .object({
                    tableCellLocation: z
                      .object({
                        tableStartLocation: z
                          .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                          .describe("The location where the table starts"),
                        rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                        columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                      })
                      .describe("The location where the table column will be inserted"),
                    insertRight: z
                      .boolean()
                      .describe("Whether to insert the column to the right of the reference column"),
                  })
                  .describe("Inserts a new table column"),
              }),
              z.object({
                deleteTableRow: z
                  .object({
                    tableCellLocation: z
                      .object({
                        tableStartLocation: z
                          .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                          .describe("The location where the table starts"),
                        rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                        columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                      })
                      .describe("The location of the row to delete"),
                  })
                  .describe("Deletes a table row"),
              }),
              z.object({
                deleteTableColumn: z
                  .object({
                    tableCellLocation: z
                      .object({
                        tableStartLocation: z
                          .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                          .describe("The location where the table starts"),
                        rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                        columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                      })
                      .describe("The location of the column to delete"),
                  })
                  .describe("Deletes a table column"),
              }),
              z.object({
                updateParagraphStyle: z
                  .object({
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range of paragraphs to update"),
                    paragraphStyle: z
                      .object({
                        alignment: z
                          .enum(["ALIGNMENT_UNSPECIFIED", "START", "CENTER", "END", "JUSTIFIED"])
                          .describe("The text alignment")
                          .optional(),
                        direction: z
                          .enum(["CONTENT_DIRECTION_UNSPECIFIED", "LEFT_TO_RIGHT", "RIGHT_TO_LEFT"])
                          .describe("The text direction")
                          .optional(),
                        indentStart: z
                          .object({
                            magnitude: z.coerce.number().describe("The magnitude of indentation").optional(),
                            unit: z.string().describe("The units of indentation").optional(),
                          })
                          .describe("The amount of indentation for the paragraph")
                          .optional(),
                        indentEnd: z
                          .object({})
                          .catchall(z.any())
                          .describe("The amount of indentation from the end")
                          .optional(),
                        indentFirstLine: z
                          .object({})
                          .catchall(z.any())
                          .describe("The amount of indentation for the first line")
                          .optional(),
                        keepLinesTogether: z
                          .boolean()
                          .describe("Whether to keep all lines on the same page")
                          .optional(),
                        keepWithNext: z.boolean().describe("Whether to keep with the next paragraph").optional(),
                        lineSpacing: z.coerce.number().describe("The amount of space between lines").optional(),
                        spaceAbove: z
                          .object({})
                          .catchall(z.any())
                          .describe("The amount of space above the paragraph")
                          .optional(),
                        spaceBelow: z
                          .object({})
                          .catchall(z.any())
                          .describe("The amount of space below the paragraph")
                          .optional(),
                        spacingMode: z
                          .enum(["SPACING_MODE_UNSPECIFIED", "NEVER_COLLAPSE", "COLLAPSE_LISTS"])
                          .describe("The spacing mode")
                          .optional(),
                        tabStops: z
                          .array(
                            z.object({
                              offset: z.object({}).catchall(z.any()).describe("The offset of the tab stop").optional(),
                              alignment: z.string().describe("The alignment of the tab stop").optional(),
                            }),
                          )
                          .describe("The tab stops for the paragraph")
                          .optional(),
                      })
                      .describe("The styles to set on the paragraphs"),
                    fields: z.string().describe("The fields that should be updated"),
                  })
                  .describe("Updates the style of paragraphs"),
              }),
              z.object({
                createParagraphBullets: z
                  .object({
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range of paragraphs to bullet"),
                    bulletPreset: z
                      .enum([
                        "BULLET_UNSPECIFIED",
                        "BULLET_DISC_CIRCLE_SQUARE",
                        "BULLET_DIAMONDX_ARROW3D_SQUARE",
                        "BULLET_CHECKBOX",
                        "BULLET_ARROW_DIAMOND_DISC",
                        "BULLET_STAR_CIRCLE_SQUARE",
                        "BULLET_ARROW3D_CIRCLE_SQUARE",
                        "BULLET_LEFTTRIANGLE_DIAMOND_DISC",
                        "BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE",
                        "BULLET_DIAMOND_CIRCLE_SQUARE",
                        "NUMBERED_DECIMAL_NESTED",
                        "NUMBERED_DECIMAL_PARENTHESIS_NESTED",
                        "NUMBERED_DECIMAL_PERIOD_NESTED",
                        "NUMBERED_UPPERALPHA_PARENTHESIS_NESTED",
                        "NUMBERED_UPPERROMAN_PARENTHESIS_NESTED",
                        "NUMBERED_LOWERALPHA_PARENTHESIS_NESTED",
                        "NUMBERED_LOWERROMAN_PARENTHESIS_NESTED",
                      ])
                      .describe("The preset type of bullet to use"),
                  })
                  .describe("Creates bullets for paragraphs"),
              }),
              z.object({
                deleteParagraphBullets: z
                  .object({
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range of paragraphs to remove bullets from"),
                  })
                  .describe("Deletes bullets from paragraphs"),
              }),
              z.object({
                insertPageBreak: z
                  .object({
                    location: z
                      .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                      .describe("The location at which to insert the page break"),
                  })
                  .describe("Inserts a page break"),
              }),
              z.object({
                updateDocumentStyle: z
                  .object({
                    documentStyle: z
                      .object({
                        background: z
                          .object({})
                          .catchall(z.any())
                          .describe("The background of the document")
                          .optional(),
                        defaultHeaderId: z.string().describe("The ID of the default header").optional(),
                        defaultFooterId: z.string().describe("The ID of the default footer").optional(),
                        evenPageHeaderId: z.string().describe("The ID of the header used on even pages").optional(),
                        evenPageFooterId: z.string().describe("The ID of the footer used on even pages").optional(),
                        firstPageHeaderId: z
                          .string()
                          .describe("The ID of the header used on the first page")
                          .optional(),
                        firstPageFooterId: z
                          .string()
                          .describe("The ID of the footer used on the first page")
                          .optional(),
                        marginTop: z.object({}).catchall(z.any()).describe("The top page margin").optional(),
                        marginBottom: z.object({}).catchall(z.any()).describe("The bottom page margin").optional(),
                        marginRight: z.object({}).catchall(z.any()).describe("The right page margin").optional(),
                        marginLeft: z.object({}).catchall(z.any()).describe("The left page margin").optional(),
                        pageNumberStart: z.coerce
                          .number()
                          .describe("The page number from which to start counting")
                          .optional(),
                        pageSize: z
                          .object({
                            width: z.object({}).catchall(z.any()).describe("The width of the page").optional(),
                            height: z.object({}).catchall(z.any()).describe("The height of the page").optional(),
                          })
                          .describe("The size of the pages in the document")
                          .optional(),
                        useCustomHeaderFooterMargins: z
                          .boolean()
                          .describe("Whether to use custom margins for headers and footers")
                          .optional(),
                      })
                      .describe("The styles to set on the document"),
                    fields: z.string().describe("The fields that should be updated"),
                  })
                  .describe("Updates the style of the document"),
              }),
              z.object({
                createHeader: z
                  .object({
                    type: z
                      .enum(["HEADER_TYPE_UNSPECIFIED", "DEFAULT", "FIRST_PAGE", "EVEN_PAGE"])
                      .describe("The type of header to create"),
                  })
                  .describe("Creates a header"),
              }),
              z.object({
                createFooter: z
                  .object({
                    type: z
                      .enum(["FOOTER_TYPE_UNSPECIFIED", "DEFAULT", "FIRST_PAGE", "EVEN_PAGE"])
                      .describe("The type of footer to create"),
                  })
                  .describe("Creates a footer"),
              }),
              z.object({
                updateTableCellStyle: z
                  .object({
                    tableCellStyle: z
                      .object({
                        backgroundColor: z
                          .object({})
                          .catchall(z.any())
                          .describe("The background color of the cells")
                          .optional(),
                        borderBottom: z
                          .object({})
                          .catchall(z.any())
                          .describe("The bottom border of the cells")
                          .optional(),
                        borderLeft: z.object({}).catchall(z.any()).describe("The left border of the cells").optional(),
                        borderRight: z
                          .object({})
                          .catchall(z.any())
                          .describe("The right border of the cells")
                          .optional(),
                        borderTop: z.object({}).catchall(z.any()).describe("The top border of the cells").optional(),
                        columnSpan: z.coerce.number().describe("The number of columns that the cell spans").optional(),
                        contentAlignment: z
                          .string()
                          .describe("The alignment of the content within the cells")
                          .optional(),
                        paddingBottom: z
                          .object({})
                          .catchall(z.any())
                          .describe("The bottom padding of the cells")
                          .optional(),
                        paddingLeft: z
                          .object({})
                          .catchall(z.any())
                          .describe("The left padding of the cells")
                          .optional(),
                        paddingRight: z
                          .object({})
                          .catchall(z.any())
                          .describe("The right padding of the cells")
                          .optional(),
                        paddingTop: z.object({}).catchall(z.any()).describe("The top padding of the cells").optional(),
                        rowSpan: z.coerce.number().describe("The number of rows that the cell spans").optional(),
                      })
                      .describe("The style to apply to the cells"),
                    fields: z.string().describe("The fields that should be updated"),
                    tableRange: z
                      .object({
                        tableCellLocation: z
                          .object({
                            tableStartLocation: z
                              .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                              .describe("The location where the table starts"),
                            rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                            columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                          })
                          .describe("The location of the table cell"),
                        rowSpan: z.coerce.number().describe("The number of rows that the range should span"),
                        columnSpan: z.coerce.number().describe("The number of columns that the range should span"),
                      })
                      .describe("The table range to apply the style to"),
                  })
                  .describe("Updates the style of table cells"),
              }),
              z.object({
                mergeTableCells: z
                  .object({
                    tableRange: z
                      .object({
                        tableCellLocation: z
                          .object({
                            tableStartLocation: z
                              .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                              .describe("The location where the table starts"),
                            rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                            columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                          })
                          .describe("The location of the table cell"),
                        rowSpan: z.coerce.number().describe("The number of rows that the range should span"),
                        columnSpan: z.coerce.number().describe("The number of columns that the range should span"),
                      })
                      .describe("The table range to merge"),
                  })
                  .describe("Merges table cells together"),
              }),
              z.object({
                unmergeTableCells: z
                  .object({
                    tableRange: z
                      .object({
                        tableCellLocation: z
                          .object({
                            tableStartLocation: z
                              .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                              .describe("The location where the table starts"),
                            rowIndex: z.coerce.number().describe("The zero-based row index").optional(),
                            columnIndex: z.coerce.number().describe("The zero-based column index").optional(),
                          })
                          .describe("The location of the table cell"),
                        rowSpan: z.coerce.number().describe("The number of rows that the range should span"),
                        columnSpan: z.coerce.number().describe("The number of columns that the range should span"),
                      })
                      .describe("The table range to unmerge"),
                  })
                  .describe("Unmerges merged table cells"),
              }),
              z.object({
                createNamedRange: z
                  .object({
                    name: z.string().describe("The name of the range"),
                    range: z
                      .object({
                        startIndex: z.coerce.number().describe("The zero-based starting index of the range"),
                        endIndex: z.coerce.number().describe("The zero-based ending index of the range (exclusive)"),
                      })
                      .describe("The range to name"),
                  })
                  .describe("Creates a named range"),
              }),
              z.object({
                deleteNamedRange: z
                  .object({ name: z.string().describe("The name of the range to delete") })
                  .describe("Deletes a named range"),
              }),
              z.object({
                replaceNamedRangeContent: z
                  .object({
                    name: z.string().describe("The name of the range to replace"),
                    text: z.string().describe("The text to replace with"),
                  })
                  .describe("Replaces the content of a named range"),
              }),
              z.object({
                insertInlineImage: z
                  .object({
                    location: z
                      .object({ index: z.coerce.number().describe("The zero-based index in the document") })
                      .describe("The location at which to insert the image"),
                    uri: z.string().describe("The image URI"),
                    objectSize: z
                      .object({
                        width: z.object({}).catchall(z.any()).describe("The width of the image").optional(),
                        height: z.object({}).catchall(z.any()).describe("The height of the image").optional(),
                      })
                      .describe("The size that the object should appear as in the document"),
                  })
                  .describe("Inserts an inline image at a specific location"),
              }),
              z.object({
                deleteHeader: z
                  .object({ headerId: z.string().describe("The ID of the header to delete") })
                  .describe("Deletes a header"),
              }),
              z.object({
                deleteFooter: z
                  .object({ footerId: z.string().describe("The ID of the footer to delete") })
                  .describe("Deletes a footer"),
              }),
            ];
            const errors = schemas.reduce<z.ZodError[]>(
              (errors, schema) => (result => (result.error ? [...errors, result.error] : errors))(schema.safeParse(x)),
              [],
            );
            if (schemas.length - errors.length !== 1) {
              ctx.addIssue({
                path: ctx.path,
                code: "invalid_union",
                unionErrors: errors,
                message: "Invalid input: Should pass single schema",
              });
            }
          }),
        )
        .describe("A single update request that must contain exactly one of the following operations"),
    )
    .describe(
      "Array of requests to apply to the document. See https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/request#Request",
    )
    .optional(),
});

export type googleOauthUpdateDocParamsType = z.infer<typeof googleOauthUpdateDocParamsSchema>;

export const googleOauthUpdateDocOutputSchema = z.object({
  success: z.boolean().describe("Whether the document was updated successfully"),
  documentId: z.string().describe("The ID of the updated Google Doc").optional(),
  documentUrl: z.string().describe("The URL to access the updated Google Doc").optional(),
  error: z.string().describe("The error message if the update failed").optional(),
});

export type googleOauthUpdateDocOutputType = z.infer<typeof googleOauthUpdateDocOutputSchema>;
export type googleOauthUpdateDocFunction = ActionFunction<
  googleOauthUpdateDocParamsType,
  AuthParamsType,
  googleOauthUpdateDocOutputType
>;

export const googleOauthScheduleCalendarMeetingParamsSchema = z.object({
  calendarId: z.string().describe("The ID of the calendar to schedule the meeting on"),
  name: z.string().describe("The name of the meeting"),
  start: z.string().describe("The start time of the meeting (in datetime format)"),
  end: z.string().describe("The end time of the meeting (in datetime format)"),
  description: z.string().describe("The description of the meeting").optional(),
  attendees: z
    .array(z.string().describe("The emails of the attendees"))
    .describe("The attendees of the meeting")
    .optional(),
  useGoogleMeet: z.boolean().describe("Whether to use Google Meet for the meeting").optional(),
  timeZone: z
    .string()
    .describe("The time zone for the meeting, IANA Time Zone identifier (e.g., 'America/New_York')")
    .optional(),
  transparency: z
    .enum(["opaque", "transparent"])
    .describe(
      'Opaque is the default value, and it blocks time on the calendar. This is equivalent to setting "Show me as" to "Busy" in the UI. Transparent means the event does not block time on the calendar. This is equivalent to setting "Show me as" to "Available" in the UI.',
    )
    .optional(),
  recurrence: z
    .object({
      frequency: z.enum(["DAILY", "WEEKLY", "MONTHLY", "YEARLY"]).describe("How often the meeting repeats").optional(),
      interval: z.coerce.number().gte(1).describe("The interval between recurrences (e.g., every 2 weeks)").optional(),
      count: z.coerce.number().gte(1).describe("Number of occurrences after which to stop the recurrence").optional(),
      until: z.string().describe("End date for the recurrence in RFC3339 format (YYYY-MM-DD)").optional(),
      byDay: z
        .array(z.enum(["MO", "TU", "WE", "TH", "FR", "SA", "SU"]))
        .describe("Days of the week when the meeting occurs (for WEEKLY frequency)")
        .optional(),
      byMonthDay: z
        .array(z.coerce.number().gte(1).lte(31))
        .describe("Days of the month when the meeting occurs (for MONTHLY frequency)")
        .optional(),
    })
    .describe("Recurring meeting configuration. If not provided, creates a one-time meeting.")
    .optional(),
});

export type googleOauthScheduleCalendarMeetingParamsType = z.infer<
  typeof googleOauthScheduleCalendarMeetingParamsSchema
>;

export const googleOauthScheduleCalendarMeetingOutputSchema = z.object({
  success: z.boolean().describe("Whether the meeting was scheduled successfully"),
  eventId: z.string().describe("The ID of the event that was scheduled").optional(),
  eventUrl: z.string().describe("The URL to access the scheduled event").optional(),
  eventDayOfWeek: z
    .string()
    .describe("The day of the week when the event is scheduled (e.g., Monday, Tuesday, etc.)")
    .optional(),
  error: z.string().describe("The error that occurred if the meeting was not scheduled successfully").optional(),
});

export type googleOauthScheduleCalendarMeetingOutputType = z.infer<
  typeof googleOauthScheduleCalendarMeetingOutputSchema
>;
export type googleOauthScheduleCalendarMeetingFunction = ActionFunction<
  googleOauthScheduleCalendarMeetingParamsType,
  AuthParamsType,
  googleOauthScheduleCalendarMeetingOutputType
>;

export const googleOauthListCalendarsParamsSchema = z.object({
  maxResults: z.coerce.number().describe("Maximum number of calendars to return, defaults to 250").optional(),
});

export type googleOauthListCalendarsParamsType = z.infer<typeof googleOauthListCalendarsParamsSchema>;

export const googleOauthListCalendarsOutputSchema = z.object({
  success: z.boolean().describe("Whether the calendars were listed successfully"),
  calendars: z
    .array(z.object({ id: z.string().describe("The calendar ID"), summary: z.string().describe("The calendar name") }))
    .describe("List of calendars"),
  error: z.string().describe("Error message if listing failed").optional(),
});

export type googleOauthListCalendarsOutputType = z.infer<typeof googleOauthListCalendarsOutputSchema>;
export type googleOauthListCalendarsFunction = ActionFunction<
  googleOauthListCalendarsParamsType,
  AuthParamsType,
  googleOauthListCalendarsOutputType
>;

export const googleOauthListCalendarEventsParamsSchema = z.object({
  calendarId: z.string().describe("The ID of the calendar to list events from"),
  query: z.string().describe("Optional free-text search query to filter events").optional(),
  maxResults: z.coerce.number().describe("Maximum number of events to return, defaults to 250").optional(),
  timeMin: z
    .string()
    .describe(
      "Optional lower bound (exclusive) for an event's end time to filter by. Must be an RFC3339 timestamp with mandatory time zone offset, for example, 2011-06-03T10:00:00-07:00, 2011-06-03T10:00:00Z.",
    )
    .optional(),
  timeMax: z
    .string()
    .describe(
      "Optional upper bound (exclusive) for an event's start time to filter by. Must be an RFC3339 timestamp with mandatory time zone offset, for example, 2011-06-03T10:00:00-07:00, 2011-06-03T10:00:00Z.",
    )
    .optional(),
});

export type googleOauthListCalendarEventsParamsType = z.infer<typeof googleOauthListCalendarEventsParamsSchema>;

export const googleOauthListCalendarEventsOutputSchema = z.object({
  success: z.boolean().describe("Whether the events were listed successfully"),
  events: z
    .array(
      z
        .object({
          id: z.string().describe("Event unique identifier").optional(),
          status: z.string().describe("Status of the event (e.g., confirmed, cancelled)").optional(),
          url: z.string().describe("Link to the event in the Google Calendar web UI").optional(),
          title: z.string().describe("Title of the event").optional(),
          description: z.string().describe("Description of the event").optional(),
          location: z.string().describe("Geographic location of the event as free-form text").optional(),
          start: z.string().describe("Start date/time (for timed events, RFC3339 timestamp)").optional(),
          startDayOfWeek: z
            .string()
            .describe("The day of the week when the event starts (e.g., Monday, Tuesday, etc.)")
            .optional(),
          end: z.string().describe("End date/time (for timed events, RFC3339 timestamp)").optional(),
          endDayOfWeek: z
            .string()
            .describe("The day of the week when the event ends (e.g., Monday, Tuesday, etc.)")
            .optional(),
          attendees: z
            .array(
              z.object({
                email: z.string().describe("The attendee's email address").optional(),
                displayName: z.string().describe("The attendee's name").optional(),
                responseStatus: z
                  .string()
                  .describe("The attendee's response status (accepted, declined, etc.)")
                  .optional(),
              }),
            )
            .describe("List of attendees")
            .optional(),
          organizer: z
            .object({
              email: z.string().describe("The organizer's email address").optional(),
              displayName: z.string().describe("The organizer's name").optional(),
            })
            .describe("The organizer of the event")
            .optional(),
          hangoutLink: z.string().describe("Google Meet link for the event, if available").optional(),
          created: z.string().describe("Creation time of the event (RFC3339 timestamp)").optional(),
          updated: z.string().describe("Last modification time of the event (RFC3339 timestamp)").optional(),
          attachments: z
            .array(
              z.object({
                fileId: z.string().describe("ID of the attached file").optional(),
                fileUrl: z.string().describe("URL link to the attachment").optional(),
                title: z.string().describe("Attachment title").optional(),
                mimeType: z.string().describe("Internet media type (MIME type) of the attachment").optional(),
              }),
            )
            .describe("List of file attachments for the event")
            .optional(),
          eventType: z
            .string()
            .describe('Differentiate "workingLocation" events, which simply specify a location, from real meetings')
            .optional(),
          transparency: z
            .string()
            .describe(
              'Whether the event blocks time on the calendar and is considered a "busy" time. Populated when transparent.',
            )
            .optional(),
        })
        .describe("A calendar event"),
    )
    .describe("List of events"),
  timezone: z
    .string()
    .describe(
      "Timezone the user is currently based out of, given by their calender, follows the IANA Time Zone Database format, defaults to UTC if not defined",
    )
    .optional(),
  error: z.string().describe("Error message if listing failed").optional(),
});

export type googleOauthListCalendarEventsOutputType = z.infer<typeof googleOauthListCalendarEventsOutputSchema>;
export type googleOauthListCalendarEventsFunction = ActionFunction<
  googleOauthListCalendarEventsParamsType,
  AuthParamsType,
  googleOauthListCalendarEventsOutputType
>;

export const googleOauthUpdateCalendarEventParamsSchema = z.object({
  calendarId: z.string().describe("The ID of the calendar containing the event"),
  eventId: z.string().describe("The ID of the event to update"),
  updates: z
    .object({
      title: z.string().describe("The new title of the event").optional(),
      description: z.string().describe("The new description of the event").optional(),
      start: z.string().describe("The new start date/time (RFC3339 timestamp)").optional(),
      end: z.string().describe("The new end date/time (RFC3339 timestamp)").optional(),
      location: z.string().describe("The new location of the event").optional(),
      attendees: z
        .array(z.string().describe("The email of the attendee"))
        .describe("The new list of attendees")
        .optional(),
      status: z.string().describe("The new status of the event (e.g., confirmed, cancelled)").optional(),
      organizer: z
        .object({
          email: z.string().describe("The organizer's email address").optional(),
          displayName: z.string().describe("The organizer's name").optional(),
        })
        .describe("The new organizer of the event")
        .optional(),
      timeZone: z
        .string()
        .describe("The time zone for the event, IANA Time Zone identifier (e.g., 'America/New_York')")
        .optional(),
      transparency: z
        .enum(["opaque", "transparent"])
        .describe(
          'Opaque is the default value, and it blocks time on the calendar. This is equivalent to setting "Show me as" to "Busy" in the UI. Transparent means the event does not block time on the calendar.',
        )
        .optional(),
    })
    .describe("The fields to update on the event")
    .optional(),
});

export type googleOauthUpdateCalendarEventParamsType = z.infer<typeof googleOauthUpdateCalendarEventParamsSchema>;

export const googleOauthUpdateCalendarEventOutputSchema = z.object({
  success: z.boolean().describe("Whether the event was updated successfully"),
  eventId: z.string().describe("The ID of the updated event").optional(),
  eventUrl: z.string().describe("The URL to access the updated event").optional(),
  error: z.string().describe("The error that occurred if the event was not updated successfully").optional(),
});

export type googleOauthUpdateCalendarEventOutputType = z.infer<typeof googleOauthUpdateCalendarEventOutputSchema>;
export type googleOauthUpdateCalendarEventFunction = ActionFunction<
  googleOauthUpdateCalendarEventParamsType,
  AuthParamsType,
  googleOauthUpdateCalendarEventOutputType
>;

export const googleOauthEditAGoogleCalendarEventParamsSchema = z.object({
  calendarId: z.string().describe("The ID of the calendar containing the event"),
  eventId: z.string().describe("The ID of the event to edit"),
  title: z.string().describe("The new title/summary of the event").optional(),
  description: z.string().describe("The new description of the event").optional(),
  start: z.string().describe("The new start date/time (RFC3339 timestamp)").optional(),
  end: z.string().describe("The new end date/time (RFC3339 timestamp)").optional(),
  location: z.string().describe("The new location of the event").optional(),
  attendees: z
    .array(z.string().describe("The email address of the attendee"))
    .describe("The new list of attendees (replaces existing attendees)")
    .optional(),
  status: z.string().describe("The new status of the event (confirmed, tentative, cancelled)").optional(),
  organizer: z
    .object({
      email: z.string().describe("The organizer's email address").optional(),
      displayName: z.string().describe("The organizer's display name").optional(),
    })
    .describe("The new organizer of the event")
    .optional(),
  timeZone: z
    .string()
    .describe("The time zone for the event, IANA Time Zone identifier (e.g., 'America/New_York')")
    .optional(),
  transparency: z
    .enum(["opaque", "transparent"])
    .describe(
      'Opaque is the default value, and it blocks time on the calendar. This is equivalent to setting "Show me as" to "Busy" in the UI. Transparent means the event does not block time on the calendar.',
    )
    .optional(),
});

export type googleOauthEditAGoogleCalendarEventParamsType = z.infer<
  typeof googleOauthEditAGoogleCalendarEventParamsSchema
>;

export const googleOauthEditAGoogleCalendarEventOutputSchema = z.object({
  success: z.boolean().describe("Whether the event was edited successfully"),
  eventId: z.string().describe("The ID of the edited event").optional(),
  eventUrl: z.string().describe("The URL to access the edited event").optional(),
  eventDayOfWeek: z
    .string()
    .describe("The day of the week when the edited event occurs (e.g., Monday, Tuesday, etc.)")
    .optional(),
  error: z.string().describe("The error that occurred if the event was not edited successfully").optional(),
});

export type googleOauthEditAGoogleCalendarEventOutputType = z.infer<
  typeof googleOauthEditAGoogleCalendarEventOutputSchema
>;
export type googleOauthEditAGoogleCalendarEventFunction = ActionFunction<
  googleOauthEditAGoogleCalendarEventParamsType,
  AuthParamsType,
  googleOauthEditAGoogleCalendarEventOutputType
>;

export const googleOauthDeleteCalendarEventParamsSchema = z.object({
  calendarId: z.string().describe("The ID of the calendar containing the event"),
  eventId: z.string().describe("The ID of the event to delete"),
});

export type googleOauthDeleteCalendarEventParamsType = z.infer<typeof googleOauthDeleteCalendarEventParamsSchema>;

export const googleOauthDeleteCalendarEventOutputSchema = z.object({
  success: z.boolean().describe("Whether the event was deleted successfully"),
  error: z.string().describe("The error that occurred if the event was not deleted successfully").optional(),
});

export type googleOauthDeleteCalendarEventOutputType = z.infer<typeof googleOauthDeleteCalendarEventOutputSchema>;
export type googleOauthDeleteCalendarEventFunction = ActionFunction<
  googleOauthDeleteCalendarEventParamsType,
  AuthParamsType,
  googleOauthDeleteCalendarEventOutputType
>;

export const googleOauthCreateSpreadsheetParamsSchema = z.object({
  title: z.string().describe("The title of the new spreadsheet"),
  sheets: z
    .array(
      z.object({
        title: z.string().describe("The title of the sheet").optional(),
        gridProperties: z
          .object({
            rowCount: z.coerce.number().describe("The number of rows in the sheet").optional(),
            columnCount: z.coerce.number().describe("The number of columns in the sheet").optional(),
            frozenRowCount: z.coerce.number().describe("The number of frozen rows").optional(),
            frozenColumnCount: z.coerce.number().describe("The number of frozen columns").optional(),
          })
          .optional(),
      }),
    )
    .describe("The initial sheets to create in the spreadsheet")
    .optional(),
  properties: z
    .object({
      locale: z.string().describe("The locale of the spreadsheet (e.g., en_US)").optional(),
      timeZone: z.string().describe("The time zone of the spreadsheet (e.g., America/New_York)").optional(),
      autoRecalc: z.enum(["ON_CHANGE", "MINUTE", "HOUR"]).describe("When to recalculate the spreadsheet").optional(),
    })
    .describe("Properties for the spreadsheet")
    .optional(),
});

export type googleOauthCreateSpreadsheetParamsType = z.infer<typeof googleOauthCreateSpreadsheetParamsSchema>;

export const googleOauthCreateSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the spreadsheet was created successfully"),
  spreadsheetId: z.string().describe("The ID of the created spreadsheet").optional(),
  spreadsheetUrl: z.string().describe("The URL to access the created spreadsheet").optional(),
  sheets: z
    .array(
      z.object({
        sheetId: z.coerce.number().describe("The ID of the sheet").optional(),
        title: z.string().describe("The title of the sheet").optional(),
        index: z.coerce.number().describe("The index of the sheet").optional(),
      }),
    )
    .describe("Information about the created sheets")
    .optional(),
  error: z.string().describe("The error that occurred if the spreadsheet was not created successfully").optional(),
});

export type googleOauthCreateSpreadsheetOutputType = z.infer<typeof googleOauthCreateSpreadsheetOutputSchema>;
export type googleOauthCreateSpreadsheetFunction = ActionFunction<
  googleOauthCreateSpreadsheetParamsType,
  AuthParamsType,
  googleOauthCreateSpreadsheetOutputType
>;

export const googleOauthGetSpreadsheetMetadataParamsSchema = z.object({
  spreadsheetId: z.string().describe("The ID of the Google Spreadsheet to fetch metadata for"),
});

export type googleOauthGetSpreadsheetMetadataParamsType = z.infer<typeof googleOauthGetSpreadsheetMetadataParamsSchema>;

export const googleOauthGetSpreadsheetMetadataOutputSchema = z.object({
  success: z.boolean().describe("Whether spreadsheet metadata was fetched successfully"),
  spreadsheetId: z.string().describe("The spreadsheet ID").optional(),
  spreadsheetTitle: z.string().describe("The spreadsheet title").optional(),
  sheets: z
    .array(
      z.object({
        sheetId: z.coerce.number().describe("The ID of the sheet").optional(),
        title: z.string().describe("The sheet title").optional(),
        index: z.coerce.number().describe("The sheet index").optional(),
        gid: z.coerce.number().describe("The gid used in Google Sheets URLs (same value as sheetId)").optional(),
      }),
    )
    .describe("The list of sheets in the spreadsheet")
    .optional(),
  error: z.string().describe("The error that occurred if metadata retrieval failed").optional(),
});

export type googleOauthGetSpreadsheetMetadataOutputType = z.infer<typeof googleOauthGetSpreadsheetMetadataOutputSchema>;
export type googleOauthGetSpreadsheetMetadataFunction = ActionFunction<
  googleOauthGetSpreadsheetMetadataParamsType,
  AuthParamsType,
  googleOauthGetSpreadsheetMetadataOutputType
>;

export const googleOauthUpdateSpreadsheetParamsSchema = z.object({
  spreadsheetId: z.string().describe("The ID of the Google Spreadsheet to update"),
  requests: z
    .array(
      z
        .object({})
        .catchall(z.any())
        .and(
          z.any().superRefine((x, ctx) => {
            const schemas = [
              z
                .object({
                  addSheet: z.object({
                    properties: z
                      .object({
                        title: z.string().describe("The title of the new sheet").optional(),
                        gridProperties: z
                          .object({
                            rowCount: z.coerce.number().describe("The number of rows in the sheet").optional(),
                            columnCount: z.coerce.number().describe("The number of columns in the sheet").optional(),
                          })
                          .optional(),
                      })
                      .optional(),
                  }),
                })
                .describe("Add or update a sheet"),
              z
                .object({
                  deleteSheet: z.object({
                    sheetId: z.coerce.number().describe("The ID of the sheet to delete").optional(),
                  }),
                })
                .describe("Delete a sheet"),
              z
                .object({
                  updateCells: z.object({
                    range: z
                      .object({
                        sheetId: z.coerce.number().describe("The ID of the sheet").optional(),
                        startRowIndex: z.coerce.number().describe("The start row (0-based, inclusive)").optional(),
                        endRowIndex: z.coerce.number().describe("The end row (0-based, exclusive)").optional(),
                        startColumnIndex: z.coerce
                          .number()
                          .describe("The start column (0-based, inclusive)")
                          .optional(),
                        endColumnIndex: z.coerce.number().describe("The end column (0-based, exclusive)").optional(),
                      })
                      .optional(),
                    rows: z
                      .array(
                        z.object({
                          values: z
                            .array(
                              z.object({
                                userEnteredValue: z
                                  .object({
                                    stringValue: z.string().optional(),
                                    numberValue: z.coerce.number().optional(),
                                    boolValue: z.boolean().optional(),
                                    formulaValue: z.string().optional(),
                                  })
                                  .optional(),
                              }),
                            )
                            .optional(),
                        }),
                      )
                      .optional(),
                  }),
                })
                .describe("Update cells in a range"),
              z
                .object({
                  updateSheetProperties: z.object({
                    properties: z
                      .object({
                        sheetId: z.coerce.number().describe("The ID of the sheet to update").optional(),
                        title: z.string().describe("The new title of the sheet").optional(),
                        gridProperties: z
                          .object({
                            rowCount: z.coerce.number().describe("The new number of rows").optional(),
                            columnCount: z.coerce.number().describe("The new number of columns").optional(),
                            frozenRowCount: z.coerce.number().describe("The number of frozen rows").optional(),
                            frozenColumnCount: z.coerce.number().describe("The number of frozen columns").optional(),
                          })
                          .optional(),
                      })
                      .optional(),
                    fields: z
                      .string()
                      .describe("The fields to update (comma-separated list using JSON field paths)")
                      .optional(),
                  }),
                })
                .describe("Update sheet properties"),
              z
                .object({
                  updateSpreadsheetProperties: z.object({
                    properties: z
                      .object({
                        title: z.string().describe("The title of the spreadsheet").optional(),
                        locale: z.string().describe("The locale of the spreadsheet (e.g., en_US)").optional(),
                        timeZone: z
                          .string()
                          .describe("The time zone of the spreadsheet (e.g., America/New_York)")
                          .optional(),
                        autoRecalc: z
                          .enum(["ON_CHANGE", "MINUTE", "HOUR"])
                          .describe("When to recalculate the spreadsheet")
                          .optional(),
                        defaultFormat: z
                          .object({
                            backgroundColor: z
                              .object({
                                red: z.coerce.number().describe("The red component [0.0, 1.0]").optional(),
                                green: z.coerce.number().describe("The green component [0.0, 1.0]").optional(),
                                blue: z.coerce.number().describe("The blue component [0.0, 1.0]").optional(),
                                alpha: z.coerce.number().describe("The alpha component [0.0, 1.0]").optional(),
                              })
                              .optional(),
                            numberFormat: z
                              .object({
                                type: z
                                  .enum([
                                    "TEXT",
                                    "NUMBER",
                                    "PERCENT",
                                    "CURRENCY",
                                    "DATE",
                                    "TIME",
                                    "DATE_TIME",
                                    "SCIENTIFIC",
                                  ])
                                  .describe("The type of the number format")
                                  .optional(),
                                pattern: z.string().describe("Pattern string used for formatting").optional(),
                              })
                              .optional(),
                            textFormat: z
                              .object({
                                foregroundColor: z
                                  .object({
                                    red: z.coerce.number().describe("The red component [0.0, 1.0]").optional(),
                                    green: z.coerce.number().describe("The green component [0.0, 1.0]").optional(),
                                    blue: z.coerce.number().describe("The blue component [0.0, 1.0]").optional(),
                                    alpha: z.coerce.number().describe("The alpha component [0.0, 1.0]").optional(),
                                  })
                                  .optional(),
                                fontFamily: z.string().describe("The font family").optional(),
                                fontSize: z.coerce.number().describe("The size of the font in points").optional(),
                                bold: z.boolean().describe("Whether the text is bold").optional(),
                                italic: z.boolean().describe("Whether the text is italic").optional(),
                                strikethrough: z.boolean().describe("Whether the text has a strikethrough").optional(),
                                underline: z.boolean().describe("Whether the text is underlined").optional(),
                              })
                              .optional(),
                          })
                          .optional(),
                      })
                      .optional(),
                    fields: z
                      .string()
                      .describe("The fields to update (comma-separated list using JSON field paths)")
                      .optional(),
                  }),
                })
                .describe("Update spreadsheet properties"),
            ];
            const errors = schemas.reduce<z.ZodError[]>(
              (errors, schema) => (result => (result.error ? [...errors, result.error] : errors))(schema.safeParse(x)),
              [],
            );
            if (schemas.length - errors.length !== 1) {
              ctx.addIssue({
                path: ctx.path,
                code: "invalid_union",
                unionErrors: errors,
                message: "Invalid input: Should pass single schema",
              });
            }
          }),
        ),
    )
    .describe("The requests to update the spreadsheet with"),
});

export type googleOauthUpdateSpreadsheetParamsType = z.infer<typeof googleOauthUpdateSpreadsheetParamsSchema>;

export const googleOauthUpdateSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the spreadsheet was updated successfully"),
  spreadsheetUrl: z.string().describe("The URL of the updated spreadsheet").optional(),
  replies: z
    .array(
      z
        .object({})
        .catchall(z.any())
        .and(
          z
            .object({
              addSheet: z
                .object({
                  properties: z
                    .object({
                      sheetId: z.coerce.number().describe("The ID of the newly created sheet").optional(),
                      title: z.string().describe("The title of the new sheet").optional(),
                      index: z.coerce.number().describe("The index of the new sheet").optional(),
                    })
                    .optional(),
                })
                .optional(),
            })
            .describe("Reply to adding a sheet"),
        )
        .describe("The reply to a request"),
    )
    .describe("The replies to the requests")
    .optional(),
  error: z.string().describe("The error that occurred if the spreadsheet was not updated successfully").optional(),
});

export type googleOauthUpdateSpreadsheetOutputType = z.infer<typeof googleOauthUpdateSpreadsheetOutputSchema>;
export type googleOauthUpdateSpreadsheetFunction = ActionFunction<
  googleOauthUpdateSpreadsheetParamsType,
  AuthParamsType,
  googleOauthUpdateSpreadsheetOutputType
>;

export const googleOauthAppendRowsToSpreadsheetParamsSchema = z.object({
  spreadsheetId: z
    .string()
    .describe(
      'The ID of the Google Spreadsheet to update. This should be provided by the user. Can be found in the URL of the spreadsheet. For example, "1bWp1w2OVwH19mkXEiLIaP8As7N-9c_3EXF_Eo5d5Nm0".',
    ),
  sheetName: z
    .string()
    .describe('The name of the SHEET to append to. This should be provided by the user. For example, "Sheet1".')
    .optional(),
  rows: z
    .array(
      z
        .array(z.string().describe("The string value of the cell"))
        .describe("A list of cell values for this row, each as a plain string"),
    )
    .describe(
      'Rows of cells to append to the spreadsheet. Each row is an array of string cell values. For example, [["Alice", "30"], ["Bob", "25"]].',
    ),
});

export type googleOauthAppendRowsToSpreadsheetParamsType = z.infer<
  typeof googleOauthAppendRowsToSpreadsheetParamsSchema
>;

export const googleOauthAppendRowsToSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the spreadsheet was updated successfully"),
  spreadsheetUrl: z.string().describe("The URL of the updated spreadsheet").optional(),
  error: z.string().describe("The error that occurred if the spreadsheet was not updated successfully").optional(),
});

export type googleOauthAppendRowsToSpreadsheetOutputType = z.infer<
  typeof googleOauthAppendRowsToSpreadsheetOutputSchema
>;
export type googleOauthAppendRowsToSpreadsheetFunction = ActionFunction<
  googleOauthAppendRowsToSpreadsheetParamsType,
  AuthParamsType,
  googleOauthAppendRowsToSpreadsheetOutputType
>;

export const googleOauthDeleteRowFromSpreadsheetParamsSchema = z.object({
  spreadsheetId: z
    .string()
    .describe(
      'The ID of the Google Spreadsheet. This should be provided by the user. Can be found in the URL of the spreadsheet. For example, "1bWp1w2OVwH19mkXEiLIaP8As7N-9c_3EXF_Eo5d5Nm0".',
    ),
  sheetId: z.coerce
    .number()
    .int()
    .describe(
      'The ID of the specific sheet within the spreadsheet (not the sheet name). Sheet ID is 0 for the first sheet. Can be found in the URL after "gid=". For example, if the URL is "...#gid=123456789", the sheetId is 123456789.',
    ),
  rowIndex: z.coerce
    .number()
    .int()
    .describe(
      "The 0-based index of the row to delete. For example, to delete the first row (excluding headers if row 0 is headers), use rowIndex 1. To delete the header row, use rowIndex 0.",
    ),
});

export type googleOauthDeleteRowFromSpreadsheetParamsType = z.infer<
  typeof googleOauthDeleteRowFromSpreadsheetParamsSchema
>;

export const googleOauthDeleteRowFromSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the row was deleted successfully"),
  spreadsheetUrl: z.string().describe("The URL of the updated spreadsheet").optional(),
  replies: z.array(z.object({}).catchall(z.any())).describe("The replies from the batchUpdate request").optional(),
  error: z.string().describe("The error that occurred if the row was not deleted successfully").optional(),
});

export type googleOauthDeleteRowFromSpreadsheetOutputType = z.infer<
  typeof googleOauthDeleteRowFromSpreadsheetOutputSchema
>;
export type googleOauthDeleteRowFromSpreadsheetFunction = ActionFunction<
  googleOauthDeleteRowFromSpreadsheetParamsType,
  AuthParamsType,
  googleOauthDeleteRowFromSpreadsheetOutputType
>;

export const googleOauthUpdateRowsInSpreadsheetParamsSchema = z.object({
  spreadsheetId: z
    .string()
    .describe(
      'The ID of the Google Spreadsheet. This should be provided by the user. Can be found in the URL of the spreadsheet. For example, "1bWp1w2OVwH19mkXEiLIaP8As7N-9c_3EXF_Eo5d5Nm0".',
    ),
  sheetName: z
    .string()
    .describe(
      'The name of the SHEET to update. This should be provided by the user. For example, "Sheet1". Defaults to "Sheet1" if not provided.',
    )
    .optional(),
  startRow: z.coerce
    .number()
    .int()
    .describe(
      "The row number to start updating from (1-based). For example, to update starting from the first row, use 1. To start from the second row, use 2.",
    ),
  startColumn: z
    .string()
    .describe(
      'The column letter(s) to start writing from (default: "A"). For example, use "A" to start from the first column, "C" to start from column C, or "BE" to start from column BE. This allows targeting a specific column range in the spreadsheet.',
    )
    .optional(),
  rows: z
    .array(
      z
        .array(z.string().describe("The string value of the cell"))
        .describe("A list of cell values for this row, each as a plain string"),
    )
    .describe(
      'Rows of cells to update in the spreadsheet. Each row is an array of string cell values written sequentially starting from startRow/startColumn. For example, [["Alice", "30"], ["Bob", "25"]].',
    ),
});

export type googleOauthUpdateRowsInSpreadsheetParamsType = z.infer<
  typeof googleOauthUpdateRowsInSpreadsheetParamsSchema
>;

export const googleOauthUpdateRowsInSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the rows were updated successfully"),
  spreadsheetUrl: z.string().describe("The URL of the updated spreadsheet").optional(),
  updatedRange: z.string().describe("The range that was updated in A1 notation").optional(),
  updatedRows: z.coerce.number().int().describe("The number of rows that were updated").optional(),
  updatedColumns: z.coerce.number().int().describe("The number of columns that were updated").optional(),
  updatedCells: z.coerce.number().int().describe("The total number of cells that were updated").optional(),
  error: z.string().describe("The error that occurred if the rows were not updated successfully").optional(),
});

export type googleOauthUpdateRowsInSpreadsheetOutputType = z.infer<
  typeof googleOauthUpdateRowsInSpreadsheetOutputSchema
>;
export type googleOauthUpdateRowsInSpreadsheetFunction = ActionFunction<
  googleOauthUpdateRowsInSpreadsheetParamsType,
  AuthParamsType,
  googleOauthUpdateRowsInSpreadsheetOutputType
>;

export const googleOauthCreatePresentationParamsSchema = z.object({
  title: z.string().describe("The title of the presentation"),
  pageSize: z
    .object({
      width: z
        .object({
          unit: z.enum(["EMU", "PT"]).describe("The unit of the width").optional(),
          magnitude: z.coerce.number().describe("The width of the presentation").optional(),
        })
        .describe("The width object of the presentation")
        .optional(),
      height: z
        .object({
          unit: z.enum(["EMU", "PT"]).describe("The unit of the height").optional(),
          magnitude: z.coerce.number().describe("The height of the presentation").optional(),
        })
        .describe("The height object of the presentation")
        .optional(),
    })
    .describe(
      "The dimensions of every slide in the presentation. Optional; omit it to use the default page size Google applies to a new presentation.",
    )
    .optional(),
});

export type googleOauthCreatePresentationParamsType = z.infer<typeof googleOauthCreatePresentationParamsSchema>;

export const googleOauthCreatePresentationOutputSchema = z.object({
  success: z.boolean().describe("Whether the presentation was created successfully"),
  error: z.string().describe("The error that occurred if the presentation was not created successfully").optional(),
  presentationId: z.string().describe("The ID of the created presentation").optional(),
  presentationUrl: z.string().describe("The URL of the created presentation").optional(),
});

export type googleOauthCreatePresentationOutputType = z.infer<typeof googleOauthCreatePresentationOutputSchema>;
export type googleOauthCreatePresentationFunction = ActionFunction<
  googleOauthCreatePresentationParamsType,
  AuthParamsType,
  googleOauthCreatePresentationOutputType
>;

export const googleOauthUpdatePresentationParamsSchema = z.object({
  presentationId: z.string().describe("The ID of the presentation to update"),
  requests: z
    .array(
      z
        .object({})
        .catchall(z.any())
        .and(
          z.any().superRefine((x, ctx) => {
            const schemas = [
              z.object({
                createSlide: z
                  .object({
                    objectId: z.string().describe("The object ID for the created slide").optional(),
                    insertionIndex: z.coerce
                      .number()
                      .describe("The 0-based index where the new slide should be inserted")
                      .optional(),
                    slideLayoutReference: z
                      .object({ predefinedLayout: z.string().describe("Predefined layout of the slide").optional() })
                      .describe("Layout reference of the slide to be created")
                      .optional(),
                  })
                  .describe("Creates a new slide in the presentation"),
              }),
              z.object({
                createShape: z
                  .object({
                    objectId: z.string().describe("The object ID for the created shape"),
                    shapeType: z.string().describe("The type of shape to create"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates a new shape in the presentation"),
              }),
              z.object({
                createTable: z
                  .object({
                    objectId: z.string().describe("The object ID for the created table").optional(),
                    rows: z.coerce.number().describe("Number of rows in the table"),
                    columns: z.coerce.number().describe("Number of columns in the table"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates a new table in the presentation"),
              }),
              z.object({
                insertText: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell"),
                    text: z.string().describe("The text to be inserted"),
                    insertionIndex: z.coerce.number().describe("The index where the text will be inserted").optional(),
                  })
                  .describe("Inserts text into a shape or table cell"),
              }),
              z.object({
                insertTableRows: z
                  .object({
                    tableObjectId: z.string().describe("The table to insert rows into"),
                    insertBelow: z.boolean().describe("Whether to insert the rows below the reference cell"),
                    number: z.coerce.number().describe("The number of rows to insert").optional(),
                    cellLocation: z
                      .object({})
                      .catchall(z.any())
                      .describe("The location where rows will be inserted")
                      .optional(),
                  })
                  .describe("Inserts rows into a table"),
              }),
              z.object({
                insertTableColumns: z
                  .object({
                    tableObjectId: z.string().describe("The table to insert columns into"),
                    insertRight: z
                      .boolean()
                      .describe("Whether to insert the columns to the right of the reference cell"),
                    number: z.coerce.number().describe("The number of columns to insert").optional(),
                    cellLocation: z
                      .object({})
                      .catchall(z.any())
                      .describe("The location where columns will be inserted")
                      .optional(),
                  })
                  .describe("Inserts columns into a table"),
              }),
              z.object({
                deleteTableRow: z
                  .object({
                    tableObjectId: z.string().describe("The table to delete a row from"),
                    cellLocation: z.object({}).catchall(z.any()).describe("The location of the row to delete"),
                  })
                  .describe("Deletes a row from a table"),
              }),
              z.object({
                deleteTableColumn: z
                  .object({
                    tableObjectId: z.string().describe("The table to delete a column from"),
                    cellLocation: z.object({}).catchall(z.any()).describe("The location of the column to delete"),
                  })
                  .describe("Deletes a column from a table"),
              }),
              z.object({
                replaceAllText: z
                  .object({
                    replaceText: z.string().describe("The text that will replace the matched text"),
                    containsText: z
                      .object({
                        text: z.string().describe("The text to search for in the presentation"),
                        matchCase: z.boolean().describe("Whether the search should be case sensitive").optional(),
                      })
                      .describe("The text to search for"),
                  })
                  .describe("Replaces all instances of text matching a criteria"),
              }),
              z.object({
                deleteObject: z
                  .object({ objectId: z.string().describe("The object ID of the element to delete") })
                  .describe("Deletes an object from the presentation"),
              }),
              z.object({
                updatePageElementTransform: z
                  .object({
                    objectId: z.string().describe("The object ID of the element to update"),
                    transform: z
                      .object({
                        scaleX: z.coerce.number().describe("The horizontal scale factor").optional(),
                        scaleY: z.coerce.number().describe("The vertical scale factor").optional(),
                        translateX: z.coerce.number().describe("The horizontal translation").optional(),
                        translateY: z.coerce.number().describe("The vertical translation").optional(),
                        unit: z.string().describe("The unit for translate values").optional(),
                      })
                      .describe("The transform to apply"),
                  })
                  .describe("Updates the transform of a page element"),
              }),
              z.object({
                updateSlidesPosition: z
                  .object({
                    slideObjectIds: z.array(z.string()).describe("The IDs of the slides to reorder"),
                    insertionIndex: z.coerce
                      .number()
                      .describe("The 0-based index where the slides should be moved to")
                      .optional(),
                  })
                  .describe("Updates the position of slides in the presentation"),
              }),
              z.object({
                deleteText: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell"),
                    textRange: z
                      .object({
                        startIndex: z.coerce.number().describe("The starting index of the range (0-based)").optional(),
                        endIndex: z.coerce.number().describe("The ending index of the range (0-based)").optional(),
                      })
                      .describe("The range of text to delete")
                      .optional(),
                  })
                  .describe("Deletes text from a shape or table cell"),
              }),
              z.object({
                createImage: z
                  .object({
                    objectId: z.string().describe("The object ID for the created image").optional(),
                    url: z.string().describe("The URL of the image to insert"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates an image in the presentation"),
              }),
              z.object({
                createVideo: z
                  .object({
                    objectId: z.string().describe("The object ID for the created video").optional(),
                    url: z.string().describe("The URL of the video to insert"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates a video in the presentation"),
              }),
              z.object({
                createSheetsChart: z
                  .object({
                    objectId: z.string().describe("The object ID for the created chart").optional(),
                    spreadsheetId: z.string().describe("The ID of the Google Sheets spreadsheet containing the chart"),
                    chartId: z.coerce.number().describe("The ID of the specific chart in the spreadsheet"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates a linked chart from Google Sheets"),
              }),
              z.object({
                createLine: z
                  .object({
                    objectId: z.string().describe("The object ID for the created line").optional(),
                    lineCategory: z.string().describe("The category of line to create"),
                    elementProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The element's size and position")
                      .optional(),
                  })
                  .describe("Creates a line in the presentation"),
              }),
              z.object({
                refreshSheetsChart: z
                  .object({ objectId: z.string().describe("The object ID of the chart to refresh") })
                  .describe("Refreshes an existing linked sheets chart"),
              }),
              z.object({
                updateShapeProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape"),
                    shapeProperties: z.object({}).catchall(z.any()).describe("The properties to update"),
                  })
                  .describe("Updates the properties of a shape"),
              }),
              z.object({
                updateImageProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the image"),
                    imageProperties: z.object({}).catchall(z.any()).describe("The properties to update"),
                  })
                  .describe("Updates the properties of an image"),
              }),
              z.object({
                updateVideoProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the video"),
                    videoProperties: z.object({}).catchall(z.any()).describe("The properties to update"),
                  })
                  .describe("Updates the properties of a video"),
              }),
              z.object({
                updatePageProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the page"),
                    pageProperties: z.object({}).catchall(z.any()).describe("The properties to update"),
                  })
                  .describe("Updates the properties of a page"),
              }),
              z.object({
                updateTableCellProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the table cell"),
                    tableCellProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The properties to update for the table cell"),
                    fields: z
                      .string()
                      .describe("Comma-separated list of fields to update (e.g., 'contentAlignment,backgroundColor')")
                      .optional(),
                    tableRange: z
                      .object({})
                      .catchall(z.any())
                      .describe("The range of cells to update the properties for")
                      .optional(),
                  })
                  .describe("Updates the properties of table cells"),
              }),
              z.object({
                updateLineProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the line"),
                    lineProperties: z.object({}).catchall(z.any()).describe("The properties to update for the line"),
                    fields: z
                      .string()
                      .describe("Comma-separated list of fields to update (e.g., 'lineFill,weight')")
                      .optional(),
                  })
                  .describe("Updates the properties of a line"),
              }),
              z.object({
                createParagraphBullets: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell containing the paragraph"),
                    bulletPreset: z
                      .string()
                      .describe("The preset type of bullet to use (e.g., BULLET_DISC_CIRCLE_SQUARE)"),
                    textRange: z
                      .object({})
                      .catchall(z.any())
                      .describe("The range of text to apply bullets to (defaults to all text if unspecified)")
                      .optional(),
                  })
                  .describe("Creates bullets for paragraphs"),
              }),
              z.object({
                replaceAllShapesWithImage: z
                  .object({
                    imageUrl: z.string().describe("The URL of the image to replace shapes with"),
                    containsText: z
                      .object({
                        text: z.string().describe("The text the shape must contain to be replaced"),
                        matchCase: z.boolean().describe("Whether the text match is case-sensitive").optional(),
                      })
                      .describe("The text to search for in shapes to be replaced"),
                    replaceMethod: z
                      .enum(["CENTER_INSIDE", "CENTER_CROP"])
                      .describe("The image replace method (Defaults to CENTER_INSIDE)")
                      .optional(),
                    pageObjectIds: z
                      .array(z.string())
                      .describe("Optional list of page object IDs to scope the replacement to")
                      .optional(),
                  })
                  .describe("Replaces all shapes matching criteria with an image"),
              }),
              z.object({
                duplicateObject: z
                  .object({
                    objectId: z.string().describe("The object ID of the object to duplicate"),
                    objectIds: z
                      .record(z.string())
                      .describe(
                        "Optional map for assigning specific object IDs to the duplicated elements (key is original ID, value is new ID)",
                      )
                      .optional(),
                  })
                  .describe("Duplicates a slide object (shape, image, table, etc.)"),
              }),
              z.object({
                updateTextStyle: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell containing the text"),
                    style: z
                      .object({})
                      .catchall(z.any())
                      .describe("The text style properties to apply (e.g., bold, fontSize)"),
                    fields: z
                      .string()
                      .describe(
                        "Comma-separated list of style fields to update using FieldMask syntax (e.g., 'bold,italic,fontSize')",
                      ),
                    textRange: z
                      .object({
                        type: z
                          .enum(["ALL", "FROM_START_INDEX", "FIXED_RANGE"])
                          .describe("The type of range")
                          .optional(),
                        startIndex: z.coerce
                          .number()
                          .describe("The start index for FROM_START_INDEX or FIXED_RANGE")
                          .optional(),
                        endIndex: z.coerce.number().describe("The end index for FIXED_RANGE").optional(),
                      })
                      .describe("The range of text to style (defaults to all text if unspecified)")
                      .optional(),
                  })
                  .describe("Updates the style of a range of text"),
              }),
              z.object({
                replaceAllShapesWithSheetsChart: z
                  .object({
                    spreadsheetId: z.string().describe("The ID of the Google Sheets spreadsheet containing the chart"),
                    chartId: z.coerce.number().describe("The ID of the chart within the spreadsheet"),
                    containsText: z
                      .object({
                        text: z.string().describe("The text the shape must contain to be replaced"),
                        matchCase: z.boolean().describe("Whether the text match is case-sensitive").optional(),
                      })
                      .describe("Criteria for shapes to replace (must contain specified text)"),
                    linkingMode: z
                      .enum(["LINKED", "NOT_LINKED_IMAGE"])
                      .describe("The linking mode of the chart (Defaults to LINKED)")
                      .optional(),
                    pageObjectIds: z
                      .array(z.string())
                      .describe("Optional list of page object IDs to scope the replacement to")
                      .optional(),
                  })
                  .describe("Replaces all shapes matching criteria with a Google Sheets chart"),
              }),
              z.object({
                deleteParagraphBullets: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell containing the paragraph"),
                    textRange: z
                      .object({
                        type: z
                          .enum(["ALL", "FROM_START_INDEX", "FIXED_RANGE"])
                          .describe("The type of range")
                          .optional(),
                        startIndex: z.coerce
                          .number()
                          .describe("The start index for FROM_START_INDEX or FIXED_RANGE")
                          .optional(),
                        endIndex: z.coerce.number().describe("The end index for FIXED_RANGE").optional(),
                      })
                      .describe("The range of text to delete bullets from (defaults to all text if unspecified)")
                      .optional(),
                  })
                  .describe("Deletes bullets from a range of paragraphs"),
              }),
              z.object({
                updateParagraphStyle: z
                  .object({
                    objectId: z.string().describe("The object ID of the shape or table cell containing the paragraph"),
                    style: z
                      .object({})
                      .catchall(z.any())
                      .describe("The paragraph style properties to apply (e.g., alignment, lineSpacing)"),
                    fields: z
                      .string()
                      .describe(
                        "Comma-separated list of style fields to update using FieldMask syntax (e.g., 'alignment,direction,lineSpacing')",
                      ),
                    textRange: z
                      .object({
                        type: z
                          .enum(["ALL", "FROM_START_INDEX", "FIXED_RANGE"])
                          .describe("The type of range")
                          .optional(),
                        startIndex: z.coerce
                          .number()
                          .describe("The start index for FROM_START_INDEX or FIXED_RANGE")
                          .optional(),
                        endIndex: z.coerce.number().describe("The end index for FIXED_RANGE").optional(),
                      })
                      .describe("The range of text to apply the style to (defaults to all paragraphs if unspecified)")
                      .optional(),
                  })
                  .describe("Updates the style of paragraphs"),
              }),
              z.object({
                updateTableBorderProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the table"),
                    tableBorderProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The border properties to update (e.g., dashStyle, weight, color)"),
                    fields: z
                      .string()
                      .describe("Comma-separated list of fields to update (e.g., 'dashStyle,weight')")
                      .optional(),
                    borderPosition: z
                      .enum(["ALL", "BOTTOM", "TOP", "LEFT", "RIGHT", "INNER_HORIZONTAL", "INNER_VERTICAL"])
                      .describe("The position of the border segments to update (defaults to ALL if unspecified)")
                      .optional(),
                    tableRange: z
                      .object({
                        location: z.object({}).catchall(z.any()).describe("The starting cell location").optional(),
                        rowSpan: z.coerce.number().describe("The number of rows in the range").optional(),
                        columnSpan: z.coerce.number().describe("The number of columns in the range").optional(),
                      })
                      .describe(
                        "The range of cells whose border should be updated (defaults to the entire table if unspecified)",
                      )
                      .optional(),
                  })
                  .describe("Updates the properties of a table border"),
              }),
              z.object({
                updateTableColumnProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the table"),
                    columnIndices: z.array(z.coerce.number()).describe("The 0-based indices of the columns to update"),
                    tableColumnProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The properties to update (e.g., columnWidth)"),
                    fields: z
                      .string()
                      .describe(
                        "Comma-separated list of fields to update using FieldMask syntax (e.g., 'columnWidth')",
                      ),
                  })
                  .describe("Updates the properties of table columns"),
              }),
              z.object({
                updateTableRowProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the table"),
                    rowIndices: z.array(z.coerce.number()).describe("The 0-based indices of the rows to update"),
                    tableRowProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The properties to update (e.g., minRowHeight)"),
                    fields: z
                      .string()
                      .describe(
                        "Comma-separated list of fields to update using FieldMask syntax (e.g., 'minRowHeight')",
                      ),
                  })
                  .describe("Updates the properties of table rows"),
              }),
              z.object({
                mergeTableCells: z
                  .object({
                    objectId: z.string().describe("The object ID of the table"),
                    tableRange: z
                      .object({
                        location: z.object({}).catchall(z.any()).describe("The starting cell location").optional(),
                        rowSpan: z.coerce.number().describe("The number of rows in the range").optional(),
                        columnSpan: z.coerce.number().describe("The number of columns in the range").optional(),
                      })
                      .describe("The range of cells to merge"),
                  })
                  .describe("Merges cells in a table"),
              }),
              z.object({
                unmergeTableCells: z
                  .object({
                    objectId: z.string().describe("The object ID of the table"),
                    tableRange: z
                      .object({
                        location: z.object({}).catchall(z.any()).describe("The starting cell location").optional(),
                        rowSpan: z.coerce.number().describe("The number of rows in the range").optional(),
                        columnSpan: z.coerce.number().describe("The number of columns in the range").optional(),
                      })
                      .describe("The range of cells to unmerge"),
                  })
                  .describe("Unmerges cells in a table"),
              }),
              z.object({
                groupObjects: z
                  .object({
                    childrenObjectIds: z.array(z.string()).describe("The object IDs of the elements to group"),
                    groupObjectId: z.string().describe("The object ID to assign to the created group"),
                  })
                  .describe("Groups multiple page elements together"),
              }),
              z.object({
                ungroupObjects: z
                  .object({ objectIds: z.array(z.string()).describe("The object IDs of the groups to ungroup") })
                  .describe("Ungroups page elements"),
              }),
              z.object({
                updatePageElementAltText: z
                  .object({
                    objectId: z.string().describe("The object ID of the page element"),
                    title: z.string().describe("The title for the alt text"),
                    description: z.string().describe("The description for the alt text"),
                  })
                  .describe("Updates the alt text for a page element"),
              }),
              z.object({
                replaceImage: z
                  .object({
                    imageObjectId: z.string().describe("The object ID of the image to replace"),
                    url: z.string().describe("The URL of the new image"),
                    replaceMethod: z
                      .enum(["CENTER_INSIDE", "CENTER_CROP"])
                      .describe("The image replace method (Defaults to CENTER_INSIDE)")
                      .optional(),
                  })
                  .describe("Replaces an existing image with a new one"),
              }),
              z.object({
                updateSlideProperties: z
                  .object({
                    objectId: z.string().describe("The object ID of the slide"),
                    slideProperties: z
                      .object({})
                      .catchall(z.any())
                      .describe("The properties to update (e.g., master reference, layout reference)"),
                    fields: z
                      .string()
                      .describe(
                        "Comma-separated list of fields to update using FieldMask syntax (e.g., 'slideBackgroundFill')",
                      ),
                  })
                  .describe("Updates the properties of a slide"),
              }),
              z.object({
                updatePageElementsZOrder: z
                  .object({
                    pageObjectIds: z.array(z.string()).describe("The object IDs of the page elements to reorder"),
                    operation: z
                      .enum(["BRING_TO_FRONT", "BRING_FORWARD", "SEND_BACKWARD", "SEND_TO_BACK"])
                      .describe("The Z-order operation to apply"),
                  })
                  .describe("Updates the Z-order of page elements"),
              }),
              z.object({
                updateLineCategory: z
                  .object({
                    objectId: z.string().describe("The object ID of the line"),
                    lineCategory: z.enum(["STRAIGHT", "BENT", "CURVED"]).describe("The new line category"),
                  })
                  .describe("Updates the category of a line"),
              }),
              z.object({
                rerouteLine: z
                  .object({ objectId: z.string().describe("The object ID of the line to reroute") })
                  .describe("Reroutes a line connection"),
              }),
            ];
            const errors = schemas.reduce<z.ZodError[]>(
              (errors, schema) => (result => (result.error ? [...errors, result.error] : errors))(schema.safeParse(x)),
              [],
            );
            if (schemas.length - errors.length !== 1) {
              ctx.addIssue({
                path: ctx.path,
                code: "invalid_union",
                unionErrors: errors,
                message: "Invalid input: Should pass single schema",
              });
            }
          }),
        ),
    )
    .describe("The requests to update the presentation with"),
});

export type googleOauthUpdatePresentationParamsType = z.infer<typeof googleOauthUpdatePresentationParamsSchema>;

export const googleOauthUpdatePresentationOutputSchema = z.object({
  success: z.boolean().describe("Whether the presentation was created successfully"),
  error: z.string().describe("The error that occurred if the presentation was not created successfully").optional(),
  presentationUrl: z.string().describe("The URL of the created presentation").optional(),
});

export type googleOauthUpdatePresentationOutputType = z.infer<typeof googleOauthUpdatePresentationOutputSchema>;
export type googleOauthUpdatePresentationFunction = ActionFunction<
  googleOauthUpdatePresentationParamsType,
  AuthParamsType,
  googleOauthUpdatePresentationOutputType
>;

export const googleOauthGetPresentationParamsSchema = z.object({
  presentationId: z.string().describe("The ID of the presentation to retrieve"),
});

export type googleOauthGetPresentationParamsType = z.infer<typeof googleOauthGetPresentationParamsSchema>;

export const googleOauthGetPresentationOutputSchema = z.object({
  success: z.boolean().describe("Whether the presentation was retrieved successfully"),
  error: z.string().describe("The error that occurred if the presentation was not retrieved successfully").optional(),
  presentation: z.any().optional(),
});

export type googleOauthGetPresentationOutputType = z.infer<typeof googleOauthGetPresentationOutputSchema>;
export type googleOauthGetPresentationFunction = ActionFunction<
  googleOauthGetPresentationParamsType,
  AuthParamsType,
  googleOauthGetPresentationOutputType
>;

export const googleOauthSearchDriveByKeywordsParamsSchema = z.object({
  keywords: z.array(z.string()).describe("List of keywords to search for in file contents."),
  limit: z.coerce.number().describe("The maximum number of files to return").optional(),
  includeTrashed: z
    .boolean()
    .describe(
      "Whether to include trashed files in the search results. Usually false unless otherwise noted by the user.",
    )
    .optional(),
});

export type googleOauthSearchDriveByKeywordsParamsType = z.infer<typeof googleOauthSearchDriveByKeywordsParamsSchema>;

export const googleOauthSearchDriveByKeywordsOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  files: z
    .array(
      z.object({
        id: z.string().describe("The file ID"),
        name: z.string().describe("The file name"),
        mimeType: z.string().describe("The MIME type of the file"),
        url: z.string().describe("The web link to view the file"),
      }),
    )
    .describe("List of files matching the search")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googleOauthSearchDriveByKeywordsOutputType = z.infer<typeof googleOauthSearchDriveByKeywordsOutputSchema>;
export type googleOauthSearchDriveByKeywordsFunction = ActionFunction<
  googleOauthSearchDriveByKeywordsParamsType,
  AuthParamsType,
  googleOauthSearchDriveByKeywordsOutputType
>;

export const googleOauthSearchDriveByQueryParamsSchema = z.object({
  query: z.string().describe("The query to search for in file contents."),
  limit: z.coerce.number().describe("The maximum number of files to return").optional(),
  searchDriveByDrive: z
    .boolean()
    .describe(
      "Whether we should search drive by drive or run a general search. Usually false unless otherwise noted by the user.",
    ),
  orderByQuery: z
    .string()
    .describe(
      "The orderBy query for sorting results (e.g., 'modifiedTime desc', 'name', 'createdTime desc'). Defaults to 'modifiedTime desc'",
    )
    .optional(),
  includeTrashed: z
    .boolean()
    .describe(
      "Whether to include trashed files in the search results. Usually false unless otherwise noted by the user.",
    )
    .optional(),
});

export type googleOauthSearchDriveByQueryParamsType = z.infer<typeof googleOauthSearchDriveByQueryParamsSchema>;

export const googleOauthSearchDriveByQueryOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  files: z
    .array(
      z.object({
        id: z.string().describe("The file ID"),
        name: z.string().describe("The file name"),
        mimeType: z.string().describe("The MIME type of the file"),
        url: z.string().describe("The web link to view the file"),
      }),
    )
    .describe("List of files matching the search")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googleOauthSearchDriveByQueryOutputType = z.infer<typeof googleOauthSearchDriveByQueryOutputSchema>;
export type googleOauthSearchDriveByQueryFunction = ActionFunction<
  googleOauthSearchDriveByQueryParamsType,
  AuthParamsType,
  googleOauthSearchDriveByQueryOutputType
>;

export const googleOauthSearchDriveByKeywordsAndGetFileContentParamsSchema = z.object({
  searchQuery: z.string().describe("The query input to Google Drive search"),
  limit: z.coerce.number().describe("The maximum number of files to return").optional(),
  fileSizeLimit: z.coerce.number().describe("The maximum length of a file in characters").optional(),
  searchDriveByDrive: z
    .boolean()
    .describe("Search drive by drive or run a general search. Usually false unless otherwise noted by the user."),
  orderByQuery: z
    .string()
    .describe(
      "The orderBy query for sorting results (e.g., 'modifiedTime desc', 'name', 'createdTime desc'). Defaults to 'modifiedTime desc'",
    )
    .optional(),
  includeTrashed: z
    .boolean()
    .describe(
      "Whether to include trashed files in the search results. Usually false unless otherwise noted by the user.",
    )
    .optional(),
});

export type googleOauthSearchDriveByKeywordsAndGetFileContentParamsType = z.infer<
  typeof googleOauthSearchDriveByKeywordsAndGetFileContentParamsSchema
>;

export const googleOauthSearchDriveByKeywordsAndGetFileContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file"),
        url: z.string().describe("The URL of the file"),
        contents: z
          .object({
            id: z.string().describe("The file ID"),
            name: z.string().describe("The file name"),
            mimeType: z.string().describe("The MIME type of the file"),
            url: z.string().describe("The web link to view the file"),
            content: z.string().describe("The data returned from the file, subject to fileSizeLimit").optional(),
          })
          .describe("The contents of the file"),
      }),
    )
    .describe("List of files matching the search")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googleOauthSearchDriveByKeywordsAndGetFileContentOutputType = z.infer<
  typeof googleOauthSearchDriveByKeywordsAndGetFileContentOutputSchema
>;
export type googleOauthSearchDriveByKeywordsAndGetFileContentFunction = ActionFunction<
  googleOauthSearchDriveByKeywordsAndGetFileContentParamsType,
  AuthParamsType,
  googleOauthSearchDriveByKeywordsAndGetFileContentOutputType
>;

export const googleOauthSearchDriveByQueryAndGetFileContentParamsSchema = z.object({
  query: z.string().describe("Google Drive API search syntax, eg \"fullText contains 'Valentine\\'s Day'\""),
  limit: z.coerce.number().describe("The maximum number of files to return").optional(),
  fileSizeLimit: z.coerce.number().describe("The maximum length of a file in characters").optional(),
  searchDriveByDrive: z
    .boolean()
    .describe("Search drive by drive or run a general search. Usually false unless otherwise noted by the user."),
  orderByQuery: z
    .string()
    .describe(
      "The orderBy query for sorting results (e.g., 'modifiedTime desc', 'name', 'createdTime desc'). Defaults to 'modifiedTime desc'",
    )
    .optional(),
  includeTrashed: z
    .boolean()
    .describe(
      "Whether to include trashed files in the search results. Usually false unless otherwise noted by the user.",
    )
    .optional(),
});

export type googleOauthSearchDriveByQueryAndGetFileContentParamsType = z.infer<
  typeof googleOauthSearchDriveByQueryAndGetFileContentParamsSchema
>;

export const googleOauthSearchDriveByQueryAndGetFileContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  files: z
    .array(
      z.object({
        id: z.string().describe("The file ID"),
        name: z.string().describe("The file name"),
        mimeType: z.string().describe("The MIME type of the file"),
        url: z.string().describe("The web link to view the file"),
        content: z.string().describe("The data returned from the file, subject to fileSizeLimit").optional(),
      }),
    )
    .describe("List of files matching the search")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googleOauthSearchDriveByQueryAndGetFileContentOutputType = z.infer<
  typeof googleOauthSearchDriveByQueryAndGetFileContentOutputSchema
>;
export type googleOauthSearchDriveByQueryAndGetFileContentFunction = ActionFunction<
  googleOauthSearchDriveByQueryAndGetFileContentParamsType,
  AuthParamsType,
  googleOauthSearchDriveByQueryAndGetFileContentOutputType
>;

export const googleOauthGetDriveFileContentByIdParamsSchema = z.object({
  fileId: z.string().describe("The ID of the file to get content from"),
  limit: z.coerce.number().describe("The character limit for the file content").optional(),
  timeoutLimit: z.coerce
    .number()
    .describe("The timeout limit for the file content retrieval (default of 15 seconds)")
    .optional(),
  fileSizeLimit: z.coerce
    .number()
    .describe("Max file size (in MB) to retrieve content from (default of 30MB)")
    .optional(),
});

export type googleOauthGetDriveFileContentByIdParamsType = z.infer<
  typeof googleOauthGetDriveFileContentByIdParamsSchema
>;

export const googleOauthGetDriveFileContentByIdOutputSchema = z.object({
  success: z.boolean().describe("Whether the file content was retrieved successfully"),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file"),
        url: z.string().describe("The URL of the file"),
        contents: z
          .object({
            content: z.string().describe("The content of the file").optional(),
            fileName: z.string().describe("The name of the file").optional(),
            fileLength: z.coerce.number().describe("The length of the file content prior to truncating").optional(),
          })
          .describe("The contents of the file"),
      }),
    )
    .describe("The results of the file content")
    .optional(),
  error: z.string().describe("Error message if file content retrieval failed").optional(),
});

export type googleOauthGetDriveFileContentByIdOutputType = z.infer<
  typeof googleOauthGetDriveFileContentByIdOutputSchema
>;
export type googleOauthGetDriveFileContentByIdFunction = ActionFunction<
  googleOauthGetDriveFileContentByIdParamsType,
  AuthParamsType,
  googleOauthGetDriveFileContentByIdOutputType
>;

export const googleOauthListGroupsParamsSchema = z.object({
  maxResults: z.coerce.number().describe("The maximum number of groups to return (max allowed is 200)").optional(),
});

export type googleOauthListGroupsParamsType = z.infer<typeof googleOauthListGroupsParamsSchema>;

export const googleOauthListGroupsOutputSchema = z.object({
  success: z.boolean().describe("Whether the groups were listed successfully"),
  groups: z
    .array(
      z.object({
        id: z.string().describe("The unique ID of the group"),
        email: z.string().describe("The email address of the group"),
        name: z.string().describe("The name of the group"),
        description: z.string().describe("The description of the group").optional(),
      }),
    )
    .describe("The list of Google Groups"),
  error: z.string().describe("The error that occurred if the groups could not be listed").optional(),
});

export type googleOauthListGroupsOutputType = z.infer<typeof googleOauthListGroupsOutputSchema>;
export type googleOauthListGroupsFunction = ActionFunction<
  googleOauthListGroupsParamsType,
  AuthParamsType,
  googleOauthListGroupsOutputType
>;

export const googleOauthGetGroupParamsSchema = z.object({
  groupKey: z.string().describe("The group's email address or unique group ID"),
});

export type googleOauthGetGroupParamsType = z.infer<typeof googleOauthGetGroupParamsSchema>;

export const googleOauthGetGroupOutputSchema = z.object({
  success: z.boolean().describe("Whether the group was retrieved successfully"),
  group: z.object({
    id: z.string().describe("The unique ID of the group"),
    email: z.string().describe("The email address of the group"),
    name: z.string().describe("The name of the group"),
    description: z.string().describe("The description of the group").optional(),
  }),
  error: z.string().describe("The error that occurred if the group could not be retrieved").optional(),
});

export type googleOauthGetGroupOutputType = z.infer<typeof googleOauthGetGroupOutputSchema>;
export type googleOauthGetGroupFunction = ActionFunction<
  googleOauthGetGroupParamsType,
  AuthParamsType,
  googleOauthGetGroupOutputType
>;

export const googleOauthListGroupMembersParamsSchema = z.object({
  groupKey: z.string().describe("The group's email address or unique group ID"),
  maxResults: z.coerce.number().describe("The maximum number of members to return (max allowed is 200)").optional(),
});

export type googleOauthListGroupMembersParamsType = z.infer<typeof googleOauthListGroupMembersParamsSchema>;

export const googleOauthListGroupMembersOutputSchema = z.object({
  success: z.boolean().describe("Whether the members were listed successfully"),
  members: z
    .array(
      z.object({
        id: z.string().describe("The unique ID of the member"),
        email: z.string().describe("The email address of the member"),
        role: z.string().describe("The role of the member in the group (OWNER, MANAGER, MEMBER)"),
        type: z.string().describe("The type of the member (USER, GROUP)"),
      }),
    )
    .describe("The list of group members"),
  error: z.string().describe("The error that occurred if the members could not be listed").optional(),
});

export type googleOauthListGroupMembersOutputType = z.infer<typeof googleOauthListGroupMembersOutputSchema>;
export type googleOauthListGroupMembersFunction = ActionFunction<
  googleOauthListGroupMembersParamsType,
  AuthParamsType,
  googleOauthListGroupMembersOutputType
>;

export const googleOauthHasGroupMemberParamsSchema = z.object({
  groupKey: z.string().describe("The group's email address or unique group ID"),
  memberKey: z.string().describe("The member's email address or unique member ID"),
});

export type googleOauthHasGroupMemberParamsType = z.infer<typeof googleOauthHasGroupMemberParamsSchema>;

export const googleOauthHasGroupMemberOutputSchema = z.object({
  success: z.boolean().describe("Whether the check was performed successfully"),
  isMember: z.boolean().describe("Whether the user is a member of the group"),
  error: z.string().describe("The error that occurred if the check could not be performed").optional(),
});

export type googleOauthHasGroupMemberOutputType = z.infer<typeof googleOauthHasGroupMemberOutputSchema>;
export type googleOauthHasGroupMemberFunction = ActionFunction<
  googleOauthHasGroupMemberParamsType,
  AuthParamsType,
  googleOauthHasGroupMemberOutputType
>;

export const googleOauthAddGroupMemberParamsSchema = z.object({
  groupKey: z.string().describe("The group's email address or unique group ID"),
  email: z.string().describe("The email address of the user to add"),
});

export type googleOauthAddGroupMemberParamsType = z.infer<typeof googleOauthAddGroupMemberParamsSchema>;

export const googleOauthAddGroupMemberOutputSchema = z.object({
  success: z.boolean().describe("Whether the member was added successfully"),
  memberID: z.string().describe("The unique ID of the member"),
  error: z.string().describe("The error that occurred if the member could not be added").optional(),
});

export type googleOauthAddGroupMemberOutputType = z.infer<typeof googleOauthAddGroupMemberOutputSchema>;
export type googleOauthAddGroupMemberFunction = ActionFunction<
  googleOauthAddGroupMemberParamsType,
  AuthParamsType,
  googleOauthAddGroupMemberOutputType
>;

export const googleOauthDeleteGroupMemberParamsSchema = z.object({
  groupKey: z.string().describe("The group's email address or unique group ID"),
  memberKey: z.string().describe("The member's email address or unique member ID"),
});

export type googleOauthDeleteGroupMemberParamsType = z.infer<typeof googleOauthDeleteGroupMemberParamsSchema>;

export const googleOauthDeleteGroupMemberOutputSchema = z.object({
  success: z.boolean().describe("Whether the member was removed successfully"),
  error: z.string().describe("The error that occurred if the member could not be removed").optional(),
});

export type googleOauthDeleteGroupMemberOutputType = z.infer<typeof googleOauthDeleteGroupMemberOutputSchema>;
export type googleOauthDeleteGroupMemberFunction = ActionFunction<
  googleOauthDeleteGroupMemberParamsType,
  AuthParamsType,
  googleOauthDeleteGroupMemberOutputType
>;

export const googleOauthQueryGoogleBigQueryParamsSchema = z.object({
  query: z.string().describe("The SQL query to execute in BigQuery"),
  projectId: z.string().describe("The Google Cloud Project ID. If not provided, will use the default project"),
  maxResults: z.coerce.number().describe("Maximum number of results to return. Defaults to 1000").optional(),
  timeoutMs: z.coerce.number().describe("Timeout for the query in milliseconds. Defaults to 30000").optional(),
  maximumBytesProcessed: z
    .string()
    .describe("Maximum bytes to process for the query. Defaults to 500000000 (500MB). Use -1 for no limit")
    .optional(),
});

export type googleOauthQueryGoogleBigQueryParamsType = z.infer<typeof googleOauthQueryGoogleBigQueryParamsSchema>;

export const googleOauthQueryGoogleBigQueryOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was executed successfully"),
  data: z
    .array(z.object({}).catchall(z.any()).describe("A row of data from the query result"))
    .describe("The query results as an array of objects")
    .optional(),
  totalRows: z.string().describe("Total number of rows in the result set").optional(),
  schema: z
    .array(
      z.object({
        name: z.string().describe("Column name").optional(),
        type: z.string().describe("Column data type").optional(),
        mode: z.string().describe("Column mode (NULLABLE, REQUIRED, REPEATED)").optional(),
      }),
    )
    .describe("Schema information for the result columns")
    .optional(),
  error: z.string().describe("Error message if query failed").optional(),
});

export type googleOauthQueryGoogleBigQueryOutputType = z.infer<typeof googleOauthQueryGoogleBigQueryOutputSchema>;
export type googleOauthQueryGoogleBigQueryFunction = ActionFunction<
  googleOauthQueryGoogleBigQueryParamsType,
  AuthParamsType,
  googleOauthQueryGoogleBigQueryOutputType
>;

export const googlemailSearchGmailMessagesParamsSchema = z.object({
  query: z.string().describe('Gmail search query (e.g. "from:alice subject:urgent")'),
  maxResults: z.coerce.number().describe("Maximum number of messages to return (optional)").optional(),
  timeout: z.coerce.number().describe("Timeout for the query in seconds (optional)").optional(),
});

export type googlemailSearchGmailMessagesParamsType = z.infer<typeof googlemailSearchGmailMessagesParamsSchema>;

export const googlemailSearchGmailMessagesOutputSchema = z.object({
  success: z.boolean(),
  error: z.string().describe("Error message if search failed").optional(),
  pageToken: z.string().describe("The token to use to get the next page of results").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the message"),
        url: z.string().describe("The URL of the message"),
        contents: z.object({
          id: z.string().describe("The message ID"),
          threadId: z.string().describe("The thread ID"),
          snippet: z.string().describe("A short part of the message text").optional(),
          labels: z.array(z.string()).describe("Labels on the message").optional(),
          internalDate: z.string().describe("Internal timestamp of the message").optional(),
          body: z.string().describe("The body of the message").optional(),
          from: z.string().describe("The from header of the message").optional(),
          to: z.string().describe("The to header of the message").optional(),
          subject: z.string().describe("The subject header of the message").optional(),
          cc: z.string().describe("The cc header of the message").optional(),
          bcc: z.string().describe("The bcc header of the message").optional(),
          error: z.string().describe("Error message if search failed").optional(),
        }),
      }),
    )
    .describe("List of matching Gmail messages"),
});

export type googlemailSearchGmailMessagesOutputType = z.infer<typeof googlemailSearchGmailMessagesOutputSchema>;
export type googlemailSearchGmailMessagesFunction = ActionFunction<
  googlemailSearchGmailMessagesParamsType,
  AuthParamsType,
  googlemailSearchGmailMessagesOutputType
>;

export const googlemailListGmailThreadsParamsSchema = z.object({
  query: z.string().describe('Gmail search query (e.g. "from:alice subject:project")'),
  maxResults: z.coerce.number().describe("Maximum number of threads to return").optional(),
});

export type googlemailListGmailThreadsParamsType = z.infer<typeof googlemailListGmailThreadsParamsSchema>;

export const googlemailListGmailThreadsOutputSchema = z.object({
  success: z.boolean(),
  threads: z
    .array(
      z.object({
        id: z.string().describe("The thread ID"),
        historyId: z.string().describe("The thread history ID"),
        messages: z
          .array(
            z.object({
              id: z.string(),
              threadId: z.string(),
              snippet: z.string(),
              labelIds: z.array(z.string()),
              internalDate: z.string(),
              emailBody: z.string(),
            }),
          )
          .describe("The messages in the thread"),
      }),
    )
    .describe("List of matching Gmail threads"),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googlemailListGmailThreadsOutputType = z.infer<typeof googlemailListGmailThreadsOutputSchema>;
export type googlemailListGmailThreadsFunction = ActionFunction<
  googlemailListGmailThreadsParamsType,
  AuthParamsType,
  googlemailListGmailThreadsOutputType
>;

export const googlemailSendGmailParamsSchema = z.object({
  to: z.array(z.string()).describe("List of recipient email addresses"),
  cc: z.array(z.string()).describe("List of CC recipient email addresses (optional)").optional(),
  bcc: z.array(z.string()).describe("List of BCC recipient email addresses (optional)").optional(),
  subject: z.string().describe("Email subject line"),
  content: z.string().describe("Email body content in HTML format"),
  threadId: z.string().describe("Optional thread ID to reply to an existing email thread").optional(),
});

export type googlemailSendGmailParamsType = z.infer<typeof googlemailSendGmailParamsSchema>;

export const googlemailSendGmailOutputSchema = z.object({
  success: z.boolean().describe("Whether the email was sent successfully"),
  messageId: z.string().describe("The ID of the sent message").optional(),
  error: z.string().describe("Error message if sending failed").optional(),
});

export type googlemailSendGmailOutputType = z.infer<typeof googlemailSendGmailOutputSchema>;
export type googlemailSendGmailFunction = ActionFunction<
  googlemailSendGmailParamsType,
  AuthParamsType,
  googlemailSendGmailOutputType
>;

export const googlemailReplyToGmailParamsSchema = z.object({
  threadId: z.string().describe("The Gmail thread ID to reply to"),
  to: z
    .array(z.string())
    .describe(
      "List of recipient email addresses. If not provided, the reply will be sent to the sender of the last message in the thread.",
    )
    .optional(),
  cc: z.array(z.string()).describe("List of CC recipient email addresses (optional)").optional(),
  bcc: z.array(z.string()).describe("List of BCC recipient email addresses (optional)").optional(),
  content: z.string().describe("Email body content in HTML format"),
});

export type googlemailReplyToGmailParamsType = z.infer<typeof googlemailReplyToGmailParamsSchema>;

export const googlemailReplyToGmailOutputSchema = z.object({
  success: z.boolean().describe("Whether the reply was sent successfully"),
  messageId: z.string().describe("The ID of the sent message").optional(),
  threadId: z.string().describe("The thread ID of the reply").optional(),
  error: z.string().describe("Error message if sending failed").optional(),
});

export type googlemailReplyToGmailOutputType = z.infer<typeof googlemailReplyToGmailOutputSchema>;
export type googlemailReplyToGmailFunction = ActionFunction<
  googlemailReplyToGmailParamsType,
  AuthParamsType,
  googlemailReplyToGmailOutputType
>;

export const googleSearchCustomSearchParamsSchema = z.object({
  query: z.string().describe("Query string to search for"),
  customSearchEngineId: z.string().describe("The Programmable Search Engine ID to use for this request"),
  dateRestrict: z
    .string()
    .describe("Restricts results to URLs based on date (e.g., d[number], w[number], m[number], y[number])")
    .optional(),
  exactTerms: z
    .string()
    .describe("Identifies a phrase that all documents in the search results must contain")
    .optional(),
  excludeTerms: z
    .string()
    .describe("Identifies a word or phrase that should not appear in any documents in the search results")
    .optional(),
  num: z.coerce.number().int().gte(1).lte(10).describe("Number of search results to return (1-10)").optional(),
  siteSearch: z
    .string()
    .describe("Specifies a given site which should always be included or excluded from results")
    .optional(),
  siteSearchFilter: z
    .enum(["e", "i"])
    .describe("Controls whether to include or exclude results from the site named in siteSearch (e=exclude, i=include)")
    .optional(),
  start: z.coerce.number().int().gte(1).lte(100).describe("The index of the first result to return").optional(),
});

export type googleSearchCustomSearchParamsType = z.infer<typeof googleSearchCustomSearchParamsSchema>;

export const googleSearchCustomSearchOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  items: z
    .array(
      z.object({
        title: z.string().describe("The title of the search result").optional(),
        link: z.string().describe("The URL of the search result").optional(),
        snippet: z.string().describe("A snippet of text from the search result").optional(),
        displayLink: z.string().describe("The displayed URL").optional(),
      }),
    )
    .describe("Array of search result items")
    .optional(),
  searchInformation: z
    .object({
      searchTime: z.coerce.number().describe("Time taken to perform the search").optional(),
      totalResults: z.string().describe("Total number of search results available").optional(),
    })
    .describe("Metadata about the search")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type googleSearchCustomSearchOutputType = z.infer<typeof googleSearchCustomSearchOutputSchema>;
export type googleSearchCustomSearchFunction = ActionFunction<
  googleSearchCustomSearchParamsType,
  AuthParamsType,
  googleSearchCustomSearchOutputType
>;

export const oktaOrgGetOktaUserByNameParamsSchema = z.object({
  name: z.string().describe("The name of the user to retrieve."),
});

export type oktaOrgGetOktaUserByNameParamsType = z.infer<typeof oktaOrgGetOktaUserByNameParamsSchema>;

export const oktaOrgGetOktaUserByNameOutputSchema = z.object({
  success: z.boolean().describe("Whether the user details were successfully retrieved."),
  user: z
    .object({
      id: z.string().describe("The user's Okta ID"),
      email: z.string().describe("The user's email address"),
      title: z.string().describe("The user's title").optional(),
      division: z.string().describe("The user's division").optional(),
      department: z.string().describe("The user's department").optional(),
      location: z.string().describe("The user's location").optional(),
    })
    .optional(),
  error: z.string().describe("Error message if retrieval failed.").optional(),
});

export type oktaOrgGetOktaUserByNameOutputType = z.infer<typeof oktaOrgGetOktaUserByNameOutputSchema>;
export type oktaOrgGetOktaUserByNameFunction = ActionFunction<
  oktaOrgGetOktaUserByNameParamsType,
  AuthParamsType,
  oktaOrgGetOktaUserByNameOutputType
>;

export const finnhubSymbolLookupParamsSchema = z.object({
  query: z.string().describe("The symbol or colloquial name of the company to look up"),
});

export type finnhubSymbolLookupParamsType = z.infer<typeof finnhubSymbolLookupParamsSchema>;

export const finnhubSymbolLookupOutputSchema = z.object({
  result: z
    .array(
      z
        .object({
          symbol: z.string().describe("The symbol of the stock").optional(),
          description: z.string().describe("The description of the stock").optional(),
        })
        .describe("The metadata of the stock"),
    )
    .describe("The results of the symbol lookup"),
});

export type finnhubSymbolLookupOutputType = z.infer<typeof finnhubSymbolLookupOutputSchema>;
export type finnhubSymbolLookupFunction = ActionFunction<
  finnhubSymbolLookupParamsType,
  AuthParamsType,
  finnhubSymbolLookupOutputType
>;

export const finnhubGetBasicFinancialsParamsSchema = z.object({
  symbol: z.string().describe("The symbol/TICKER of the stock"),
});

export type finnhubGetBasicFinancialsParamsType = z.infer<typeof finnhubGetBasicFinancialsParamsSchema>;

export const finnhubGetBasicFinancialsOutputSchema = z.object({
  result: z
    .object({
      annual: z
        .array(
          z
            .object({
              metric: z.string().describe("The name of the financial metric").optional(),
              series: z
                .array(
                  z
                    .object({
                      period: z.string().describe("The period of the financial metric in YYYY-MM-DD format").optional(),
                      v: z.coerce.number().describe("The value of the financial metric").optional(),
                    })
                    .describe("The value of the financial metric"),
                )
                .describe("The series of values for the financial metric")
                .optional(),
            })
            .describe("The annual financials of the stock"),
        )
        .describe("The annual financials of the stock")
        .optional(),
      quarterly: z
        .array(
          z
            .object({
              metric: z.string().describe("The name of the financial metric").optional(),
              series: z
                .array(
                  z
                    .object({
                      period: z.string().describe("The period of the financial metric in YYYY-MM-DD format").optional(),
                      v: z.coerce.number().describe("The value of the financial metric").optional(),
                    })
                    .describe("The value of the financial metric"),
                )
                .describe("The series of values for the financial metric")
                .optional(),
            })
            .describe("The quarterly financials of the stock"),
        )
        .describe("The quarterly financials of the stock")
        .optional(),
    })
    .describe("The basic financials of the stock"),
});

export type finnhubGetBasicFinancialsOutputType = z.infer<typeof finnhubGetBasicFinancialsOutputSchema>;
export type finnhubGetBasicFinancialsFunction = ActionFunction<
  finnhubGetBasicFinancialsParamsType,
  AuthParamsType,
  finnhubGetBasicFinancialsOutputType
>;

export const lookerEnableUserByEmailParamsSchema = z.object({
  userEmail: z.string().describe("The email address of the user to search for"),
});

export type lookerEnableUserByEmailParamsType = z.infer<typeof lookerEnableUserByEmailParamsSchema>;

export const lookerEnableUserByEmailOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  message: z.string().describe("Status message about the operation"),
  userId: z.string().describe("The ID of the user that was found").optional(),
  userDetails: z
    .object({
      id: z.string().describe("The ID of the user"),
      firstName: z.string().describe("The first name of the user"),
      lastName: z.string().describe("The last name of the user"),
      email: z.string().describe("The email of the user"),
      isDisabled: z.boolean().describe("Whether the user is disabled"),
    })
    .describe("Details about the user")
    .optional(),
});

export type lookerEnableUserByEmailOutputType = z.infer<typeof lookerEnableUserByEmailOutputSchema>;
export type lookerEnableUserByEmailFunction = ActionFunction<
  lookerEnableUserByEmailParamsType,
  AuthParamsType,
  lookerEnableUserByEmailOutputType
>;

export const salesforceUpdateRecordParamsSchema = z.object({
  recordType: z.string().describe("The Salesforce record type to update (e.g., Lead, Account, Contact)"),
  recordId: z.string().describe("The ID of the record to update"),
  fieldsToUpdate: z
    .record(z.string())
    .describe(
      "A key,value pair where the keys are the fields to update on the record and the values are the new values of those fields.",
    ),
});

export type salesforceUpdateRecordParamsType = z.infer<typeof salesforceUpdateRecordParamsSchema>;

export const salesforceUpdateRecordOutputSchema = z.object({
  success: z.boolean().describe("Whether the record was successfully updated"),
  error: z.string().describe("The error that occurred if the record was not successfully updated").optional(),
});

export type salesforceUpdateRecordOutputType = z.infer<typeof salesforceUpdateRecordOutputSchema>;
export type salesforceUpdateRecordFunction = ActionFunction<
  salesforceUpdateRecordParamsType,
  AuthParamsType,
  salesforceUpdateRecordOutputType
>;

export const salesforceCreateRecordParamsSchema = z.object({
  recordType: z.string().describe("The Salesforce record type to create (e.g., Lead, Account, Contact)"),
  fieldsToCreate: z.record(z.string()).describe("The fields to create on the record").optional(),
});

export type salesforceCreateRecordParamsType = z.infer<typeof salesforceCreateRecordParamsSchema>;

export const salesforceCreateRecordOutputSchema = z.object({
  success: z.boolean().describe("Whether the record was successfully created"),
  recordId: z.string().describe("The ID of the created object").optional(),
  error: z.string().describe("The error that occurred if the record was not successfully created").optional(),
});

export type salesforceCreateRecordOutputType = z.infer<typeof salesforceCreateRecordOutputSchema>;
export type salesforceCreateRecordFunction = ActionFunction<
  salesforceCreateRecordParamsType,
  AuthParamsType,
  salesforceCreateRecordOutputType
>;

export const salesforceCreateCaseParamsSchema = z.object({
  subject: z.string().describe("The subject of the case"),
  description: z.string().describe("The detailed description of the case"),
  priority: z.string().describe("The priority of the case (e.g., High, Medium, Low)"),
  origin: z.string().describe("The origin of the case (e.g., Phone, Email, Web)"),
  customFields: z.record(z.string()).describe("Additional custom fields to set on the case").optional(),
});

export type salesforceCreateCaseParamsType = z.infer<typeof salesforceCreateCaseParamsSchema>;

export const salesforceCreateCaseOutputSchema = z.object({
  success: z.boolean().describe("Whether the case was successfully created"),
  caseId: z.string().describe("The ID of the created case").optional(),
  error: z.string().describe("The error that occurred if the case was not successfully created").optional(),
});

export type salesforceCreateCaseOutputType = z.infer<typeof salesforceCreateCaseOutputSchema>;
export type salesforceCreateCaseFunction = ActionFunction<
  salesforceCreateCaseParamsType,
  AuthParamsType,
  salesforceCreateCaseOutputType
>;

export const salesforceGenerateSalesReportParamsSchema = z.object({
  startDate: z.string().describe("The start date for the sales report in ISO 8601 format (e.g., 2025-01-01)."),
  endDate: z.string().describe("The end date for the sales report in ISO 8601 format (e.g., 2025-01-31)."),
  filters: z
    .record(z.string())
    .describe("Additional filters for the sales report (e.g., by region, product).")
    .optional(),
});

export type salesforceGenerateSalesReportParamsType = z.infer<typeof salesforceGenerateSalesReportParamsSchema>;

export const salesforceGenerateSalesReportOutputSchema = z.object({
  success: z.boolean().describe("Whether the sales report was successfully generated."),
  reportData: z
    .array(z.record(z.string()).describe("A row in the sales report."))
    .describe("The data of the sales report.")
    .optional(),
  error: z.string().describe("The error that occurred if the sales report was not successfully generated.").optional(),
});

export type salesforceGenerateSalesReportOutputType = z.infer<typeof salesforceGenerateSalesReportOutputSchema>;
export type salesforceGenerateSalesReportFunction = ActionFunction<
  salesforceGenerateSalesReportParamsType,
  AuthParamsType,
  salesforceGenerateSalesReportOutputType
>;

export const salesforceSearchAllSalesforceRecordsParamsSchema = z.object({
  keyword: z.string().describe("The keyword to search for"),
  usesLightningKnowledge: z
    .boolean()
    .describe(
      'Whether your Salesforce instance uses lightning knowledge articles ("true" or "false"). Ask the user if unsure.',
    )
    .optional(),
  limit: z.coerce.number().describe("The maximum number of records to return").optional(),
  maxLimit: z.coerce.number().describe("The absolute maximum limit for records that can be returned").optional(),
});

export type salesforceSearchAllSalesforceRecordsParamsType = z.infer<
  typeof salesforceSearchAllSalesforceRecordsParamsSchema
>;

export const salesforceSearchAllSalesforceRecordsOutputSchema = z.object({
  success: z.boolean().describe("Whether the records were successfully retrieved"),
  results: z
    .array(
      z
        .object({
          name: z.string().describe("The name of the record").optional(),
          url: z.string().describe("The URL of the record").optional(),
          contents: z
            .object({
              id: z.string().describe("The Salesforce record ID").optional(),
              attributes: z
                .object({
                  type: z.string().describe("The Salesforce object type"),
                  url: z.string().describe("The Salesforce record URL"),
                })
                .catchall(z.any())
                .describe("Metadata about the Salesforce record")
                .optional(),
            })
            .catchall(z.any())
            .describe("The contents of the record")
            .optional(),
        })
        .describe("A record from Salesforce"),
    )
    .describe("The records that match the search")
    .optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type salesforceSearchAllSalesforceRecordsOutputType = z.infer<
  typeof salesforceSearchAllSalesforceRecordsOutputSchema
>;
export type salesforceSearchAllSalesforceRecordsFunction = ActionFunction<
  salesforceSearchAllSalesforceRecordsParamsType,
  AuthParamsType,
  salesforceSearchAllSalesforceRecordsOutputType
>;

export const salesforceListReportsParamsSchema = z.object({});

export type salesforceListReportsParamsType = z.infer<typeof salesforceListReportsParamsSchema>;

export const salesforceListReportsOutputSchema = z.object({
  success: z.boolean().describe("Whether the reports were successfully retrieved"),
  reports: z
    .array(z.object({}).catchall(z.any()).describe("A Salesforce report"))
    .describe("List of available reports")
    .optional(),
  error: z.string().describe("The error that occurred if the reports were not successfully retrieved").optional(),
});

export type salesforceListReportsOutputType = z.infer<typeof salesforceListReportsOutputSchema>;
export type salesforceListReportsFunction = ActionFunction<
  salesforceListReportsParamsType,
  AuthParamsType,
  salesforceListReportsOutputType
>;

export const salesforceExecuteReportParamsSchema = z.object({
  reportId: z.string().describe("Id for the report to execute"),
  includeDetails: z.boolean().describe("Whether to include detailed report metadata in the response").optional(),
  includeSummary: z.boolean().describe("Whether to include summary/aggregate data (totals, counts, etc.)").optional(),
});

export type salesforceExecuteReportParamsType = z.infer<typeof salesforceExecuteReportParamsSchema>;

export const salesforceExecuteReportOutputSchema = z.object({
  success: z.boolean().describe("Whether the report was successfully executed"),
  summary: z
    .object({})
    .catchall(z.any())
    .describe("Summary/aggregate data from the report (totals, counts, averages, etc.)")
    .optional(),
  reportData: z
    .object({})
    .catchall(z.any())
    .describe("The report data returned by Salesforce, including factMap with aggregates and row-level details")
    .optional(),
  error: z.string().describe("The error that occurred if the report was not successfully executed").optional(),
});

export type salesforceExecuteReportOutputType = z.infer<typeof salesforceExecuteReportOutputSchema>;
export type salesforceExecuteReportFunction = ActionFunction<
  salesforceExecuteReportParamsType,
  AuthParamsType,
  salesforceExecuteReportOutputType
>;

export const salesforceSearchSalesforceRecordsParamsSchema = z.object({
  keyword: z.string().describe("The keyword to search for"),
  recordType: z.string().describe("The type of record to search for"),
  fieldsToSearch: z.array(z.string()).describe("The fields to search for the keyword"),
  limit: z.coerce.number().describe("The maximum number of records to return").optional(),
  maxLimit: z.coerce.number().describe("The absolute maximum limit for records that can be returned").optional(),
});

export type salesforceSearchSalesforceRecordsParamsType = z.infer<typeof salesforceSearchSalesforceRecordsParamsSchema>;

export const salesforceSearchSalesforceRecordsOutputSchema = z.object({
  success: z.boolean().describe("Whether the records were successfully retrieved"),
  results: z
    .array(
      z
        .object({
          name: z.string().describe("The name of the record").optional(),
          url: z.string().describe("The URL of the record").optional(),
          contents: z
            .object({
              id: z.string().describe("The Salesforce record ID").optional(),
              attributes: z
                .object({
                  type: z.string().describe("The Salesforce object type"),
                  url: z.string().describe("The Salesforce record URL"),
                })
                .catchall(z.any())
                .describe("Metadata about the Salesforce record")
                .optional(),
            })
            .catchall(z.any())
            .describe("The contents of the record")
            .optional(),
        })
        .describe("A record from Salesforce"),
    )
    .describe("The records that match the search")
    .optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type salesforceSearchSalesforceRecordsOutputType = z.infer<typeof salesforceSearchSalesforceRecordsOutputSchema>;
export type salesforceSearchSalesforceRecordsFunction = ActionFunction<
  salesforceSearchSalesforceRecordsParamsType,
  AuthParamsType,
  salesforceSearchSalesforceRecordsOutputType
>;

export const salesforceGetSalesforceRecordsByQueryParamsSchema = z.object({
  query: z.string().describe("The SOQL query to execute"),
  limit: z.coerce.number().describe("The maximum number of records to retrieve").optional(),
});

export type salesforceGetSalesforceRecordsByQueryParamsType = z.infer<
  typeof salesforceGetSalesforceRecordsByQueryParamsSchema
>;

export const salesforceGetSalesforceRecordsByQueryOutputSchema = z.object({
  success: z.boolean().describe("Whether the records were successfully retrieved"),
  results: z.array(z.any()).describe("Array of standardized results objects").optional(),
  error: z.string().describe("The error that occurred if the records were not successfully retrieved").optional(),
});

export type salesforceGetSalesforceRecordsByQueryOutputType = z.infer<
  typeof salesforceGetSalesforceRecordsByQueryOutputSchema
>;
export type salesforceGetSalesforceRecordsByQueryFunction = ActionFunction<
  salesforceGetSalesforceRecordsByQueryParamsType,
  AuthParamsType,
  salesforceGetSalesforceRecordsByQueryOutputType
>;

export const salesforceGetRecordParamsSchema = z.object({
  recordType: z.string().describe("The Salesforce record type to retrieve (e.g., Lead, Account, Contact)"),
  recordId: z.string().describe("The ID of the record to retrieve"),
});

export type salesforceGetRecordParamsType = z.infer<typeof salesforceGetRecordParamsSchema>;

export const salesforceGetRecordOutputSchema = z.object({
  success: z.boolean().describe("Whether the record was successfully retrieved"),
  record: z.record(z.string()).describe("The retrieved record data").optional(),
  error: z.string().describe("The error that occurred if the record was not successfully retrieved").optional(),
});

export type salesforceGetRecordOutputType = z.infer<typeof salesforceGetRecordOutputSchema>;
export type salesforceGetRecordFunction = ActionFunction<
  salesforceGetRecordParamsType,
  AuthParamsType,
  salesforceGetRecordOutputType
>;

export const salesforceGetReportMetadataParamsSchema = z.object({
  reportId: z.string().describe("Id for the report to retrieve metadata for"),
});

export type salesforceGetReportMetadataParamsType = z.infer<typeof salesforceGetReportMetadataParamsSchema>;

export const salesforceGetReportMetadataOutputSchema = z.object({
  success: z.boolean().describe("Whether the report metadata was successfully retrieved"),
  metadata: z
    .object({
      reportType: z
        .object({
          type: z.string().describe("The type of the report").optional(),
          label: z.string().describe("The label of the report type").optional(),
        })
        .describe("Report type information")
        .optional(),
      detailColumns: z.array(z.string()).describe("Detail columns in the report").optional(),
      reportFilters: z.array(z.any()).describe("Filters applied to the report").optional(),
      reportBooleanFilter: z.string().describe("Boolean filter logic for the report").optional(),
      standardDateFilter: z.object({}).catchall(z.any()).describe("Standard date filter configuration").optional(),
      groupingsDown: z.array(z.any()).describe("Row groupings for the report").optional(),
      groupingsAcross: z.array(z.any()).describe("Column groupings for matrix reports").optional(),
      scope: z.string().describe("The scope of the report").optional(),
    })
    .describe("Filtered metadata from the report")
    .optional(),
  error: z
    .string()
    .describe("The error that occurred if the report metadata was not successfully retrieved")
    .optional(),
});

export type salesforceGetReportMetadataOutputType = z.infer<typeof salesforceGetReportMetadataOutputSchema>;
export type salesforceGetReportMetadataFunction = ActionFunction<
  salesforceGetReportMetadataParamsType,
  AuthParamsType,
  salesforceGetReportMetadataOutputType
>;

export const microsoftCreateDocumentParamsSchema = z.object({
  siteId: z
    .string()
    .describe(
      "The ID of the site where the document will be created (targets the site's default document library; ignored if driveId is provided)",
    )
    .optional(),
  driveId: z
    .string()
    .describe(
      "The ID of the drive (document library) to create the document in. Required to target a non-default document library; takes precedence over siteId. Can be resolved from a SharePoint URL with the getSharepointItem action",
    )
    .optional(),
  name: z
    .string()
    .describe(
      "The name of the new document, including the extension. Use .docx for a Word document (the content is converted into a real Word file) or a plain-text extension like .txt or .md. Other Office extensions (.doc, .xlsx, .xls, .pptx, .ppt) are not supported and will be rejected",
    ),
  content: z
    .string()
    .describe(
      "The plain-text content of the document. When the name ends in .docx it is converted into a Word document with one paragraph per line; otherwise it is written as-is",
    ),
  folderId: z.string().describe("The ID of the folder to create the document in (optional)").optional(),
});

export type microsoftCreateDocumentParamsType = z.infer<typeof microsoftCreateDocumentParamsSchema>;

export const microsoftCreateDocumentOutputSchema = z.object({
  documentId: z.string().describe("The ID of the created document").optional(),
  documentUrl: z.string().describe("The URL to access the created document").optional(),
  fileName: z.string().describe("The name of the created document (could be sanitized version of the name)").optional(),
  success: z.boolean().describe("Whether the document was created successfully"),
  error: z.string().describe("The error that occurred if the document was not created successfully").optional(),
});

export type microsoftCreateDocumentOutputType = z.infer<typeof microsoftCreateDocumentOutputSchema>;
export type microsoftCreateDocumentFunction = ActionFunction<
  microsoftCreateDocumentParamsType,
  AuthParamsType,
  microsoftCreateDocumentOutputType
>;

export const microsoftUpdateDocumentParamsSchema = z.object({
  siteId: z
    .string()
    .describe(
      "The ID of the site where the document is located (targets the site's default document library; ignored if driveId is provided)",
    )
    .optional(),
  driveId: z
    .string()
    .describe(
      "The ID of the drive (document library) containing the document. Required when the document is in a non-default document library; takes precedence over siteId. Can be resolved from a SharePoint URL with the getSharepointItem action",
    )
    .optional(),
  documentId: z.string().describe("The ID of the document"),
  content: z
    .string()
    .describe(
      "The new plain-text content for the document (replaces the existing content entirely). If the target file is a .docx it is converted into a Word document with one paragraph per line; other Office formats (.doc, .xlsx, .xls, .pptx, .ppt) cannot be updated",
    ),
});

export type microsoftUpdateDocumentParamsType = z.infer<typeof microsoftUpdateDocumentParamsSchema>;

export const microsoftUpdateDocumentOutputSchema = z.object({
  success: z.boolean().describe("Whether the document was updated successfully"),
  error: z.string().describe("The error that occurred if the update was not successful").optional(),
  documentUrl: z.string().describe("The URL to access the updated document").optional(),
});

export type microsoftUpdateDocumentOutputType = z.infer<typeof microsoftUpdateDocumentOutputSchema>;
export type microsoftUpdateDocumentFunction = ActionFunction<
  microsoftUpdateDocumentParamsType,
  AuthParamsType,
  microsoftUpdateDocumentOutputType
>;

export const microsoftUpdateSpreadsheetParamsSchema = z.object({
  spreadsheetId: z.string().describe("The ID of the spreadsheet to update"),
  range: z.string().describe('The range of cells to update (e.g., "Sheet1!A1:B2")'),
  values: z.array(z.array(z.string())).describe("The values to update in the specified range"),
  siteId: z
    .string()
    .describe(
      "The ID of the site where the spreadsheet is located (targets the site's default document library; ignored if driveId is provided)",
    )
    .optional(),
  driveId: z
    .string()
    .describe(
      "The ID of the drive (document library) containing the spreadsheet. Required when the spreadsheet is in a non-default document library; takes precedence over siteId. Can be resolved from a SharePoint URL with the getSharepointItem action",
    )
    .optional(),
});

export type microsoftUpdateSpreadsheetParamsType = z.infer<typeof microsoftUpdateSpreadsheetParamsSchema>;

export const microsoftUpdateSpreadsheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the spreadsheet was updated successfully"),
  error: z.string().describe("The error that occurred if the update was not successful").optional(),
  updatedRange: z.string().describe("The range that was updated in the spreadsheet").optional(),
});

export type microsoftUpdateSpreadsheetOutputType = z.infer<typeof microsoftUpdateSpreadsheetOutputSchema>;
export type microsoftUpdateSpreadsheetFunction = ActionFunction<
  microsoftUpdateSpreadsheetParamsType,
  AuthParamsType,
  microsoftUpdateSpreadsheetOutputType
>;

export const microsoftMessageTeamsChatParamsSchema = z.object({
  chatId: z.string().describe("The chat ID of the Microsoft Teams chat"),
  message: z.string().describe("The text to be messaged to the chat"),
});

export type microsoftMessageTeamsChatParamsType = z.infer<typeof microsoftMessageTeamsChatParamsSchema>;

export const microsoftMessageTeamsChatOutputSchema = z.object({
  success: z.boolean().describe("Whether the message was sent successfully"),
  error: z.string().describe("The error that occurred if the message was not sent successfully").optional(),
  messageId: z.string().describe("The ID of the message that was sent").optional(),
});

export type microsoftMessageTeamsChatOutputType = z.infer<typeof microsoftMessageTeamsChatOutputSchema>;
export type microsoftMessageTeamsChatFunction = ActionFunction<
  microsoftMessageTeamsChatParamsType,
  AuthParamsType,
  microsoftMessageTeamsChatOutputType
>;

export const microsoftMessageTeamsChannelParamsSchema = z.object({
  teamId: z.string().describe("The team ID of the Microsoft Teams channel"),
  channelId: z.string().describe("The channel ID of the Microsoft Teams channel"),
  message: z.string().describe("The text to be messaged to the channel"),
});

export type microsoftMessageTeamsChannelParamsType = z.infer<typeof microsoftMessageTeamsChannelParamsSchema>;

export const microsoftMessageTeamsChannelOutputSchema = z.object({
  success: z.boolean().describe("Whether the message was sent successfully"),
  error: z.string().describe("The error that occurred if the message was not sent successfully").optional(),
  messageId: z.string().describe("The ID of the message that was sent").optional(),
});

export type microsoftMessageTeamsChannelOutputType = z.infer<typeof microsoftMessageTeamsChannelOutputSchema>;
export type microsoftMessageTeamsChannelFunction = ActionFunction<
  microsoftMessageTeamsChannelParamsType,
  AuthParamsType,
  microsoftMessageTeamsChannelOutputType
>;

export const microsoftGetDocumentParamsSchema = z.object({
  siteId: z
    .string()
    .describe(
      "The ID of the site where the document is located (optional for OneDrive; targets the site's default document library; ignored if driveId is provided)",
    )
    .optional(),
  driveId: z
    .string()
    .describe(
      "The ID of the drive (document library) containing the document. Required when the document is in a non-default document library; takes precedence over siteId. Can be resolved from a SharePoint URL with the getSharepointItem action",
    )
    .optional(),
  documentId: z.string().describe("The ID of the document to retrieve"),
});

export type microsoftGetDocumentParamsType = z.infer<typeof microsoftGetDocumentParamsSchema>;

export const microsoftGetDocumentOutputSchema = z.object({
  success: z.boolean().describe("Whether the document was successfully retrieved"),
  content: z.string().describe("The content of the document").optional(),
  error: z.string().describe("The error that occurred if the document was not successfully retrieved").optional(),
});

export type microsoftGetDocumentOutputType = z.infer<typeof microsoftGetDocumentOutputSchema>;
export type microsoftGetDocumentFunction = ActionFunction<
  microsoftGetDocumentParamsType,
  AuthParamsType,
  microsoftGetDocumentOutputType
>;

export const microsoftGetSharepointItemParamsSchema = z.object({
  url: z.string().describe("The SharePoint or OneDrive URL to resolve (file, folder, site, or page link)"),
});

export type microsoftGetSharepointItemParamsType = z.infer<typeof microsoftGetSharepointItemParamsSchema>;

export const microsoftGetSharepointItemOutputSchema = z.object({
  success: z.boolean().describe("Whether the URL was resolved successfully"),
  item: z
    .object({
      itemType: z.string().describe("One of: file | folder | site | page").optional(),
      name: z.string().describe("The name of the item").optional(),
      webUrl: z.string().describe("The web URL of the item").optional(),
      driveId: z.string().describe("The ID of the drive containing the item (files and folders)").optional(),
      itemId: z
        .string()
        .describe("The ID of the item within its drive (for pages this is the site page ID)")
        .optional(),
      siteId: z.string().describe("The ID of the SharePoint site (sites, pages, and site-hosted items)").optional(),
      mimeType: z.string().describe("The MIME type of the file").optional(),
      sizeBytes: z.coerce.number().describe("The size of the file in bytes").optional(),
      drives: z
        .array(
          z.object({
            driveId: z.string().describe("The ID of the document library drive").optional(),
            name: z.string().describe("The name of the document library").optional(),
            webUrl: z
              .string()
              .describe("The web URL of the document library (usable as a searchSharepoint scopeUrl)")
              .optional(),
          }),
        )
        .describe("For sites — the document libraries in the site")
        .optional(),
    })
    .describe("The resolved item")
    .optional(),
  error: z.string().describe("The error that occurred if the URL was not resolved").optional(),
});

export type microsoftGetSharepointItemOutputType = z.infer<typeof microsoftGetSharepointItemOutputSchema>;
export type microsoftGetSharepointItemFunction = ActionFunction<
  microsoftGetSharepointItemParamsType,
  AuthParamsType,
  microsoftGetSharepointItemOutputType
>;

export const microsoftListSharepointFolderParamsSchema = z.object({
  url: z.string().describe("The URL of the folder (or site) to list. Provide either this or driveItem.").optional(),
  driveItem: z
    .object({
      driveId: z.string().describe("The ID of the drive containing the folder"),
      itemId: z.string().describe("The ID of the folder to list"),
    })
    .describe("The exact folder to list, as returned by getSharepointItem. Provide either this or url.")
    .optional(),
  recursive: z.boolean().describe("Whether to recursively enumerate subfolders (default false)").optional(),
  maxItems: z.coerce.number().describe("Maximum number of items to return (default 200)").optional(),
});

export type microsoftListSharepointFolderParamsType = z.infer<typeof microsoftListSharepointFolderParamsSchema>;

export const microsoftListSharepointFolderOutputSchema = z.object({
  success: z.boolean().describe("Whether the folder was listed successfully"),
  items: z
    .array(
      z.object({
        itemId: z.string().describe("The ID of the item"),
        driveId: z.string().describe("The ID of the drive containing the item").optional(),
        name: z.string().describe("The name of the item"),
        itemType: z.string().describe("One of: file | folder"),
        mimeType: z.string().describe("The MIME type of the file").optional(),
        sizeBytes: z.coerce.number().describe("The size of the file in bytes").optional(),
        webUrl: z.string().describe("The web URL of the item").optional(),
        lastModified: z.string().describe("The last modified timestamp of the item").optional(),
      }),
    )
    .describe("The items in the folder")
    .optional(),
  truncated: z.boolean().describe("True if enumeration stopped at maxItems before listing everything").optional(),
  error: z.string().describe("The error that occurred if the folder was not listed").optional(),
});

export type microsoftListSharepointFolderOutputType = z.infer<typeof microsoftListSharepointFolderOutputSchema>;
export type microsoftListSharepointFolderFunction = ActionFunction<
  microsoftListSharepointFolderParamsType,
  AuthParamsType,
  microsoftListSharepointFolderOutputType
>;

export const microsoftReadSharepointContentParamsSchema = z.object({
  url: z
    .string()
    .describe(
      "The URL of the file or page to read. Provide either this or driveItem; when both are given, driveItem takes precedence and the url is ignored.",
    )
    .optional(),
  driveItem: z
    .object({
      driveId: z.string().describe("The ID of the drive containing the file"),
      itemId: z.string().describe("The ID of the file to read"),
    })
    .describe("The exact file to read, as returned by getSharepointItem. Provide either this or url.")
    .optional(),
  charLimit: z.coerce.number().describe("The character limit for the returned content (soft truncation)").optional(),
  fileSizeLimit: z.coerce
    .number()
    .describe("Max file size (in MB) to retrieve content from (default of 50MB)")
    .optional(),
});

export type microsoftReadSharepointContentParamsType = z.infer<typeof microsoftReadSharepointContentParamsSchema>;

export const microsoftReadSharepointContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the content was retrieved successfully"),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file or page"),
        url: z.string().describe("The URL of the file or page"),
        contents: z
          .object({
            content: z.string().describe("The text content of the file or page").optional(),
            fileName: z.string().describe("The name of the file or page").optional(),
            fileLength: z.coerce.number().describe("The length of the content prior to truncating").optional(),
          })
          .describe("The contents of the file or page"),
      }),
    )
    .describe("The results of the content read")
    .optional(),
  error: z.string().describe("Error message if content retrieval failed").optional(),
});

export type microsoftReadSharepointContentOutputType = z.infer<typeof microsoftReadSharepointContentOutputSchema>;
export type microsoftReadSharepointContentFunction = ActionFunction<
  microsoftReadSharepointContentParamsType,
  AuthParamsType,
  microsoftReadSharepointContentOutputType
>;

export const microsoftSearchSharepointParamsSchema = z.object({
  query: z.string().describe("The text to search for"),
  scopeUrl: z
    .string()
    .describe(
      "A site, folder, or document library URL to restrict results to (optional — omit to search everything the user can access)",
    )
    .optional(),
  limit: z.coerce.number().describe("Maximum number of results to return (default 25)").optional(),
});

export type microsoftSearchSharepointParamsType = z.infer<typeof microsoftSearchSharepointParamsSchema>;

export const microsoftSearchSharepointOutputSchema = z.object({
  success: z.boolean().describe("Whether the search completed successfully"),
  files: z
    .array(
      z.object({
        itemId: z.string().describe("The ID of the file"),
        driveId: z.string().describe("The ID of the drive containing the file").optional(),
        name: z.string().describe("The name of the file"),
        mimeType: z.string().describe("The MIME type of the file").optional(),
        webUrl: z.string().describe("The web URL of the file").optional(),
        snippet: z.string().describe("A text snippet summarizing the match").optional(),
        lastModified: z.string().describe("The last modified timestamp of the file").optional(),
      }),
    )
    .describe("The files matching the search query")
    .optional(),
  truncated: z.boolean().describe("True if more results were available than the limit allowed").optional(),
  error: z.string().describe("The error that occurred if the search failed").optional(),
});

export type microsoftSearchSharepointOutputType = z.infer<typeof microsoftSearchSharepointOutputSchema>;
export type microsoftSearchSharepointFunction = ActionFunction<
  microsoftSearchSharepointParamsType,
  AuthParamsType,
  microsoftSearchSharepointOutputType
>;

export const githubCreateOrUpdateFileParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  filePath: z.string().describe("The path of the file to create or update"),
  branch: z.string().describe("The branch where the file will be created or updated"),
  fileContent: z.string().describe("The content of the file"),
  commitMessage: z.string().describe("The commit message for the operation"),
  noOverwrite: z.boolean().describe("Whether to prevent overwriting existing files").optional(),
});

export type githubCreateOrUpdateFileParamsType = z.infer<typeof githubCreateOrUpdateFileParamsSchema>;

export const githubCreateOrUpdateFileOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  newCommitSha: z.string().describe("The SHA of the new commit created").optional(),
  operation: z.enum(["created", "updated"]).describe("Indicates whether the file was created or updated").optional(),
});

export type githubCreateOrUpdateFileOutputType = z.infer<typeof githubCreateOrUpdateFileOutputSchema>;
export type githubCreateOrUpdateFileFunction = ActionFunction<
  githubCreateOrUpdateFileParamsType,
  AuthParamsType,
  githubCreateOrUpdateFileOutputType
>;

export const githubCreateBranchParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  branchName: z.string().describe("The name of the new branch to create"),
  baseRefOrHash: z.string().describe("The ref or hash of the base commit to create the new branch from"),
});

export type githubCreateBranchParamsType = z.infer<typeof githubCreateBranchParamsSchema>;

export const githubCreateBranchOutputSchema = z.object({
  success: z.boolean().describe("Whether the branch was created successfully"),
  error: z.string().describe("The error that occurred if the branch was not created successfully").optional(),
});

export type githubCreateBranchOutputType = z.infer<typeof githubCreateBranchOutputSchema>;
export type githubCreateBranchFunction = ActionFunction<
  githubCreateBranchParamsType,
  AuthParamsType,
  githubCreateBranchOutputType
>;

export const githubCreatePullRequestParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  head: z
    .string()
    .describe(
      "The branch containing the changes to be merged (prefix with owner: if different from the repository owner)",
    ),
  base: z.string().describe("The branch to merge the changes into"),
  title: z.string().describe("The title of the pull request"),
  description: z.string().describe("The description of the pull request").optional(),
});

export type githubCreatePullRequestParamsType = z.infer<typeof githubCreatePullRequestParamsSchema>;

export const githubCreatePullRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the pull request was created successfully"),
  error: z.string().describe("The error that occurred if the pull request was not created successfully").optional(),
  pullRequestUrl: z.string().describe("The URL of the created pull request").optional(),
  pullRequestNumber: z.coerce.number().describe("The number of the created pull request").optional(),
});

export type githubCreatePullRequestOutputType = z.infer<typeof githubCreatePullRequestOutputSchema>;
export type githubCreatePullRequestFunction = ActionFunction<
  githubCreatePullRequestParamsType,
  AuthParamsType,
  githubCreatePullRequestOutputType
>;

export const githubListPullRequestsParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  state: z.string().describe("The state of the pull requests to list (e.g., open, closed)").optional(),
});

export type githubListPullRequestsParamsType = z.infer<typeof githubListPullRequestsParamsSchema>;

export const githubListPullRequestsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The title of the pull request").optional(),
        url: z.string().describe("The URL of the pull request").optional(),
        contents: z
          .object({
            number: z.coerce.number().describe("The number of the pull request").optional(),
            title: z.string().describe("The title of the pull request").optional(),
            state: z.string().describe("The state of the pull request (e.g., open, closed)").optional(),
            url: z.string().describe("The URL of the pull request").optional(),
            createdAt: z.string().describe("The date and time when the pull request was created").optional(),
            updatedAt: z.string().describe("The date and time when the pull request was last updated").optional(),
            user: z
              .object({
                login: z.string().describe("The username of the user who created the pull request").optional(),
              })
              .optional(),
            description: z.string().describe("The description of the pull request").optional(),
          })
          .optional(),
      }),
    )
    .describe("A list of pull requests in the repository")
    .optional(),
});

export type githubListPullRequestsOutputType = z.infer<typeof githubListPullRequestsOutputSchema>;
export type githubListPullRequestsFunction = ActionFunction<
  githubListPullRequestsParamsType,
  AuthParamsType,
  githubListPullRequestsOutputType
>;

export const githubGetPullRequestDetailsParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  pullRequestNumber: z.coerce.number().describe("The number of the pull request to get details for"),
});

export type githubGetPullRequestDetailsParamsType = z.infer<typeof githubGetPullRequestDetailsParamsSchema>;

export const githubGetPullRequestDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  pullRequest: z
    .object({
      number: z.coerce.number().describe("The number of the pull request").optional(),
      title: z.string().describe("The title of the pull request").optional(),
      description: z.string().nullable().describe("The body/description of the pull request").optional(),
      state: z.enum(["open", "closed", "merged"]).describe("The state of the pull request").optional(),
      draft: z.boolean().describe("Whether the pull request is a draft").optional(),
      url: z.string().describe("The API URL of the pull request").optional(),
      htmlUrl: z.string().describe("The web URL of the pull request").optional(),
      createdAt: z.string().describe("The date and time when the pull request was created").optional(),
      updatedAt: z.string().describe("The date and time when the pull request was last updated").optional(),
      closedAt: z.string().nullable().describe("The date and time when the pull request was closed").optional(),
      mergedAt: z.string().nullable().describe("The date and time when the pull request was merged").optional(),
      author: z
        .object({ login: z.string().describe("The username of the pull request author").optional() })
        .describe("The user who created the pull request")
        .optional(),
      assignees: z
        .array(z.object({ login: z.string().describe("The username of the assignee").optional() }))
        .describe("Users assigned to the pull request")
        .optional(),
      reviewers: z
        .array(z.object({ login: z.string().describe("The username of the reviewer").optional() }))
        .describe("Users requested to review the pull request")
        .optional(),
      labels: z
        .array(
          z.object({
            name: z.string().describe("The name of the label").optional(),
            color: z.string().describe("The color of the label").optional(),
            description: z.string().nullable().describe("The description of the label").optional(),
          }),
        )
        .describe("Labels applied to the pull request")
        .optional(),
      head: z
        .object({
          ref: z.string().describe("The name of the head branch").optional(),
          sha: z.string().describe("The SHA of the head commit").optional(),
          repo: z
            .object({
              name: z.string().describe("The name of the head repository").optional(),
              fullName: z.string().describe("The full name of the head repository").optional(),
              owner: z
                .object({ login: z.string().describe("The username of the head repository owner").optional() })
                .optional(),
            })
            .optional(),
        })
        .describe("The head branch of the pull request")
        .optional(),
      base: z
        .object({
          ref: z.string().describe("The name of the base branch").optional(),
          sha: z.string().describe("The SHA of the base commit").optional(),
          repo: z
            .object({
              name: z.string().describe("The name of the base repository").optional(),
              fullName: z.string().describe("The full name of the base repository").optional(),
              owner: z
                .object({ login: z.string().describe("The username of the base repository owner").optional() })
                .optional(),
            })
            .optional(),
        })
        .describe("The base branch of the pull request")
        .optional(),
      mergeable: z.boolean().nullable().describe("Whether the pull request can be merged").optional(),
      mergeableState: z.string().nullable().describe("The mergeable state of the pull request").optional(),
      merged: z.boolean().describe("Whether the pull request has been merged").optional(),
      commits: z.coerce.number().describe("The number of commits in the pull request").optional(),
      additions: z.coerce.number().describe("The number of additions in the pull request").optional(),
      deletions: z.coerce.number().describe("The number of deletions in the pull request").optional(),
      changedFiles: z.coerce.number().describe("The number of files changed in the pull request").optional(),
      milestone: z
        .object({
          title: z.string().describe("The title of the milestone").optional(),
          description: z.string().nullable().describe("The description of the milestone").optional(),
          state: z.string().describe("The state of the milestone").optional(),
          dueOn: z.string().nullable().describe("The due date of the milestone").optional(),
        })
        .nullable()
        .describe("The milestone associated with the pull request")
        .optional(),
    })
    .describe("Detailed information about the pull request")
    .optional(),
});

export type githubGetPullRequestDetailsOutputType = z.infer<typeof githubGetPullRequestDetailsOutputSchema>;
export type githubGetPullRequestDetailsFunction = ActionFunction<
  githubGetPullRequestDetailsParamsType,
  AuthParamsType,
  githubGetPullRequestDetailsOutputType
>;

export const githubGetFileContentParamsSchema = z.object({
  organization: z.string().describe("The organization that owns the repository"),
  repository: z.string().describe("The repository name"),
  path: z.string().describe("The file path to get content from"),
});

export type githubGetFileContentParamsType = z.infer<typeof githubGetFileContentParamsSchema>;

export const githubGetFileContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file").optional(),
        url: z.string().describe("The URL of the file in the Github UI").optional(),
        contents: z
          .object({
            content: z.string().describe("The decoded file content as a string").optional(),
            size: z.coerce.number().describe("The size of the file in bytes").optional(),
            name: z.string().describe("The name of the file").optional(),
            htmlUrl: z.string().describe("The URL of the file in the Github UI").optional(),
          })
          .optional(),
      }),
    )
    .describe("A list of Github files")
    .optional(),
});

export type githubGetFileContentOutputType = z.infer<typeof githubGetFileContentOutputSchema>;
export type githubGetFileContentFunction = ActionFunction<
  githubGetFileContentParamsType,
  AuthParamsType,
  githubGetFileContentOutputType
>;

export const githubListDirectoryParamsSchema = z.object({
  organization: z.string().describe("The organization that owns the repository"),
  repository: z.string().describe("The repository name"),
  path: z.string().describe("The path to list directory contents from"),
});

export type githubListDirectoryParamsType = z.infer<typeof githubListDirectoryParamsSchema>;

export const githubListDirectoryOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file"),
        url: z.string().describe("The URL of the file in the Github UI"),
        contents: z
          .object({
            path: z.string().describe("The path of the file"),
            type: z.string().describe("The type of the file"),
            size: z.coerce.number().describe("The size of the file in bytes"),
          })
          .describe("The contents of the file"),
      }),
    )
    .describe("Array of directory contents")
    .optional(),
});

export type githubListDirectoryOutputType = z.infer<typeof githubListDirectoryOutputSchema>;
export type githubListDirectoryFunction = ActionFunction<
  githubListDirectoryParamsType,
  AuthParamsType,
  githubListDirectoryOutputType
>;

export const githubSearchOrganizationParamsSchema = z.object({
  organization: z.string().describe("The organization to search for data in"),
  query: z.string().describe("The query to search for within the organization"),
  repository: z.string().describe("The repository to search for data in").optional(),
});

export type githubSearchOrganizationParamsType = z.infer<typeof githubSearchOrganizationParamsSchema>;

export const githubSearchOrganizationOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful."),
  error: z.string().describe("Error message if the operation failed.").optional(),
  results: z
    .array(
      z.object({
        type: z.enum(["code", "commit", "issueOrPullRequest"]).describe("The type of search result."),
        name: z.string().describe("The name or identifier for the result (e.g., file name, commit SHA, or PR title)."),
        url: z.string().describe("The API URL of the result."),
        contents: z
          .any()
          .superRefine((x, ctx) => {
            const schemas = [
              z
                .object({
                  name: z.string().describe("The name of the file that had a match."),
                  path: z.string().describe("The path of the file that had a match."),
                  sha: z.string().describe("The short SHA of the commit containing the match."),
                  url: z.string().describe("The API URL of the file that had a match."),
                  score: z.coerce.number().describe("The similarity score of the match."),
                  textMatches: z
                    .array(
                      z.object({
                        object_url: z.string().describe("The API URL of the matched object.").optional(),
                        object_type: z.string().describe("The type of object that was matched.").optional(),
                        fragment: z.string().describe("Text snippet showing the match.").optional(),
                        matches: z
                          .array(
                            z.object({
                              text: z.string().describe("The text that matched.").optional(),
                              indices: z
                                .array(z.coerce.number())
                                .describe("Start and end indices of the match.")
                                .optional(),
                            }),
                          )
                          .describe("List of matches found in the fragment."),
                      }),
                    )
                    .describe("A list of text matches found within the file."),
                })
                .describe("Code search result content."),
              z
                .object({
                  sha: z.string().describe("The commit SHA."),
                  url: z.string().describe("The API URL of the commit."),
                  commit: z.object({
                    message: z.string().describe("The commit message."),
                    author: z.object({
                      name: z.string().describe("The commit author name."),
                      email: z.string().describe("The commit author email."),
                      date: z.string().describe("The commit date."),
                    }),
                  }),
                  author: z
                    .object({
                      login: z.string().describe("GitHub username of the author.").optional(),
                      html_url: z.string().describe("URL to the author’s GitHub profile.").optional(),
                    })
                    .describe("The GitHub user who authored the commit.")
                    .optional(),
                  score: z.coerce.number().describe("The commit search relevance score."),
                  files: z
                    .array(
                      z.object({
                        filename: z.string().describe("The filename of the changed file."),
                        status: z.string().describe("The status of the change (added, modified, deleted)."),
                        patch: z.string().describe("The diff patch (truncated).").optional(),
                      }),
                    )
                    .describe("List of files changed in the commit.")
                    .optional(),
                })
                .describe("Commit search result content."),
              z
                .object({
                  number: z.coerce.number().describe("The issue or pull request number."),
                  title: z.string().describe("The title of the issue or pull request."),
                  html_url: z.string().describe("The URL of the issue or pull request."),
                  state: z.enum(["open", "closed"]).describe("The state of the issue or pull request."),
                  isPullRequest: z.boolean().describe("Whether the item is a pull request."),
                  body: z.string().describe("The body text of the issue or pull request.").optional(),
                  user: z
                    .object({
                      name: z.string().describe("The user’s display name.").optional(),
                      email: z.string().describe("The user’s email address, if available.").optional(),
                    })
                    .describe("The user who created the issue or pull request."),
                  score: z.coerce.number().describe("The search result relevance score."),
                  files: z
                    .array(
                      z.object({
                        filename: z.string().describe("File name in the PR diff."),
                        status: z.string().describe("File change status (added, modified, removed)."),
                        patch: z.string().describe("Diff patch content (truncated).").optional(),
                      }),
                    )
                    .describe("Files associated with the pull request.")
                    .optional(),
                })
                .describe("Issue or pull request search result content."),
            ];
            const errors = schemas.reduce<z.ZodError[]>(
              (errors, schema) => (result => (result.error ? [...errors, result.error] : errors))(schema.safeParse(x)),
              [],
            );
            if (schemas.length - errors.length !== 1) {
              ctx.addIssue({
                path: ctx.path,
                code: "invalid_union",
                unionErrors: errors,
                message: "Invalid input: Should pass single schema",
              });
            }
          })
          .describe("The contents of the result, which vary depending on its type."),
      }),
    )
    .describe("List of search results.")
    .optional(),
});

export type githubSearchOrganizationOutputType = z.infer<typeof githubSearchOrganizationOutputSchema>;
export type githubSearchOrganizationFunction = ActionFunction<
  githubSearchOrganizationParamsType,
  AuthParamsType,
  githubSearchOrganizationOutputType
>;

export const githubGetBranchParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  branchName: z.string().describe("The name of the branch to retrieve"),
});

export type githubGetBranchParamsType = z.infer<typeof githubGetBranchParamsSchema>;

export const githubGetBranchOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  branch: z
    .object({
      name: z.string().describe("The name of the branch").optional(),
      commit: z
        .object({
          sha: z.string().describe("The SHA of the commit").optional(),
          node_id: z.string().describe("The node ID of the commit").optional(),
          url: z.string().describe("The API URL of the commit").optional(),
          html_url: z.string().describe("The HTML URL of the commit").optional(),
          comments_url: z.string().describe("The URL for commit comments").optional(),
          commit: z
            .object({
              author: z
                .object({ name: z.string().optional(), email: z.string().optional(), date: z.string().optional() })
                .nullable()
                .describe("The commit author")
                .optional(),
              committer: z
                .object({ name: z.string().optional(), email: z.string().optional(), date: z.string().optional() })
                .nullable()
                .describe("The commit committer")
                .optional(),
              message: z.string().describe("The commit message").optional(),
              tree: z
                .object({ sha: z.string().optional(), url: z.string().optional() })
                .describe("The commit tree")
                .optional(),
              url: z.string().describe("The commit URL").optional(),
              comment_count: z.coerce.number().describe("Number of comments on the commit").optional(),
            })
            .describe("The git commit object")
            .optional(),
          author: z
            .object({
              login: z.string().optional(),
              id: z.coerce.number().optional(),
              node_id: z.string().optional(),
              avatar_url: z.string().optional(),
              html_url: z.string().optional(),
              type: z.string().optional(),
            })
            .nullable()
            .describe("The commit author user")
            .optional(),
          committer: z
            .object({
              login: z.string().optional(),
              id: z.coerce.number().optional(),
              node_id: z.string().optional(),
              avatar_url: z.string().optional(),
              html_url: z.string().optional(),
              type: z.string().optional(),
            })
            .nullable()
            .describe("The commit committer user")
            .optional(),
          parents: z
            .array(
              z.object({ sha: z.string().optional(), url: z.string().optional(), html_url: z.string().optional() }),
            )
            .describe("The commit parents")
            .optional(),
        })
        .describe("The commit information")
        .optional(),
      _links: z
        .object({
          html: z.string().describe("The HTML URL of the branch").optional(),
          self: z.string().describe("The API URL of the branch").optional(),
        })
        .describe("Links related to the branch")
        .optional(),
      protected: z.boolean().describe("Whether the branch is protected").optional(),
      protection: z
        .object({
          enabled: z.boolean().describe("Whether protection is enabled").optional(),
          required_status_checks: z
            .object({
              enforcement_level: z.string().optional(),
              contexts: z.array(z.string()).optional(),
              strict: z.boolean().optional(),
            })
            .nullable()
            .describe("Required status checks")
            .optional(),
        })
        .nullable()
        .describe("Branch protection details")
        .optional(),
      protection_url: z.string().describe("The URL of the branch protection settings").optional(),
    })
    .describe("The branch information")
    .optional(),
});

export type githubGetBranchOutputType = z.infer<typeof githubGetBranchOutputSchema>;
export type githubGetBranchFunction = ActionFunction<
  githubGetBranchParamsType,
  AuthParamsType,
  githubGetBranchOutputType
>;

export const githubListCommitsParamsSchema = z.object({
  repositoryOwner: z.string().describe("The owner of the repository, this is a GitHub username"),
  repositoryName: z.string().describe("The name of the repository"),
  branch: z.string().describe("The branch to list commits from (defaults to default branch)").optional(),
  since: z
    .string()
    .describe("Only show commits after this date (ISO 8601 format, e.g., 2023-01-01T00:00:00Z)")
    .optional(),
  until: z
    .string()
    .describe("Only show commits before this date (ISO 8601 format, e.g., 2023-12-31T23:59:59Z)")
    .optional(),
  author: z.string().describe("Filter commits by author (GitHub username or email)").optional(),
  perPage: z.coerce.number().describe("Number of commits to return per page (default 30, max 100)").optional(),
  page: z.coerce.number().describe("Page number for pagination (default 1)").optional(),
});

export type githubListCommitsParamsType = z.infer<typeof githubListCommitsParamsSchema>;

export const githubListCommitsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  commits: z
    .array(
      z.object({
        sha: z.string().describe("The SHA hash of the commit"),
        url: z.string().describe("The API URL of the commit"),
        htmlUrl: z.string().describe("The web URL of the commit"),
        commit: z.object({
          message: z.string().describe("The commit message"),
          author: z.object({
            name: z.string().describe("The name of the commit author"),
            email: z.string().describe("The email of the commit author"),
            date: z.string().describe("The date when the commit was authored (ISO 8601 format)"),
          }),
          committer: z.object({
            name: z.string().describe("The name of the commit committer"),
            email: z.string().describe("The email of the commit committer"),
            date: z.string().describe("The date when the commit was committed (ISO 8601 format)"),
          }),
          tree: z.object({
            sha: z.string().describe("The SHA of the tree object"),
            url: z.string().describe("The API URL of the tree object"),
          }),
          commentCount: z.coerce.number().describe("The number of comments on the commit").optional(),
        }),
        author: z
          .object({ login: z.string().describe("The GitHub username of the commit author").optional() })
          .nullable(),
        parents: z
          .array(
            z.object({
              sha: z.string().describe("The SHA of the parent commit"),
              url: z.string().describe("The API URL of the parent commit"),
              htmlUrl: z.string().describe("The web URL of the parent commit"),
            }),
          )
          .describe("The parent commits")
          .optional(),
      }),
    )
    .describe("List of commits in the repository")
    .optional(),
  totalCount: z.coerce.number().describe("Total number of commits (if available)").optional(),
  hasMore: z.boolean().describe("Whether there are more commits available on subsequent pages").optional(),
});

export type githubListCommitsOutputType = z.infer<typeof githubListCommitsOutputSchema>;
export type githubListCommitsFunction = ActionFunction<
  githubListCommitsParamsType,
  AuthParamsType,
  githubListCommitsOutputType
>;

export const notionSearchByTitleParamsSchema = z.object({
  query: z.string().describe("The query to search for in Notion titles"),
});

export type notionSearchByTitleParamsType = z.infer<typeof notionSearchByTitleParamsSchema>;

export const notionSearchByTitleOutputSchema = z.object({
  success: z.boolean().describe("Whether the search was successful"),
  results: z
    .array(
      z.object({
        id: z.string().describe("The Notion page ID"),
        title: z.string().nullable().describe("The page title").optional(),
        url: z.string().describe("The URL to the Notion page"),
      }),
    )
    .describe("List of matching Notion pages")
    .optional(),
  error: z.string().describe("Error message if search failed").optional(),
});

export type notionSearchByTitleOutputType = z.infer<typeof notionSearchByTitleOutputSchema>;
export type notionSearchByTitleFunction = ActionFunction<
  notionSearchByTitleParamsType,
  AuthParamsType,
  notionSearchByTitleOutputType
>;

export const gitlabSearchGroupParamsSchema = z.object({
  query: z.string().describe("The query that will be used to search gitlab blobs and merge requests"),
  groupId: z.string().describe("The group ID of the project to search in"),
  project: z.string().describe("The name of the project to search in").optional(),
});

export type gitlabSearchGroupParamsType = z.infer<typeof gitlabSearchGroupParamsSchema>;

export const gitlabSearchGroupOutputSchema = z.object({
  success: z.boolean().describe("Whether the search operation was successful"),
  error: z.string().describe("Error message if the search operation failed").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name/title of the search result"),
        url: z.string().describe("The URL to view the result in GitLab"),
        type: z.enum(["mergeRequest", "blob", "commit"]).describe("The type of search result"),
        contents: z.any().superRefine((x, ctx) => {
          const schemas = [
            z
              .object({
                metadata: z
                  .object({
                    id: z.coerce.number().describe("The ID of the merge request"),
                    iid: z.coerce.number().describe("The internal ID of the merge request"),
                    project_id: z.coerce.number().describe("The ID of the project the merge request belongs to"),
                    title: z.string().describe("The title of the merge request"),
                    web_url: z.string().describe("The URL of the merge request"),
                    description: z.string().describe("The description of the merge request").optional(),
                    author: z
                      .object({ name: z.string().describe("The name of the author").optional() })
                      .describe("The author of the merge request")
                      .optional(),
                    merged_at: z.string().describe("The date and time the merge request was merged").optional(),
                  })
                  .describe("The metadata of the merge request"),
                diffs: z
                  .array(
                    z.object({
                      old_path: z.string().describe("The old path of the diff"),
                      new_path: z.string().describe("The new path of the diff"),
                      diff: z.string().describe("The contents of the diff"),
                      new_file: z.boolean().describe("Whether the diff is a new file"),
                      renamed_file: z.boolean().describe("Whether the diff is a renamed file"),
                      deleted_file: z.boolean().describe("Whether the diff is a deleted file"),
                      too_large: z.boolean().describe("Whether the diff is too large").optional(),
                    }),
                  )
                  .describe("A list of diffs that match the query"),
              })
              .describe("Merge request contents"),
            z
              .object({
                metadata: z.object({
                  path: z.string().describe("The path of the blob"),
                  basename: z.string().describe("The basename of the blob"),
                  data: z.string().describe("The data of the blob"),
                  project_id: z.coerce.number().describe("The ID of the project the blob belongs to"),
                  ref: z.string().describe("The ref of the blob"),
                  startline: z.coerce.number().describe("The start line of the blob"),
                  filename: z.string().describe("The filename of the blob"),
                  web_url: z.string().describe("The URL of the blob"),
                }),
                matchedMergeRequests: z
                  .array(
                    z.object({
                      title: z.string().describe("The title of the merge request"),
                      web_url: z.string().describe("The URL of the merge request"),
                      author: z.object({}).catchall(z.any()).describe("The author of the merge request").optional(),
                      merged_at: z.string().describe("The date and time the merge request was merged").optional(),
                    }),
                  )
                  .describe("A list of merge requests that match the blob"),
              })
              .describe("Blob contents"),
            z
              .object({
                sha: z.string().describe("The commit SHA"),
                web_url: z.string().describe("The URL to view the commit in GitLab"),
                message: z.string().describe("The full commit message"),
                author: z.object({
                  name: z.string().describe("The name of the commit author"),
                  email: z.string().describe("The email of the commit author"),
                }),
                created_at: z.string().describe("The date/time the commit was created"),
                files: z
                  .array(
                    z.object({
                      old_path: z.string().describe("The old path of the file"),
                      new_path: z.string().describe("The new path of the file"),
                      diff: z.string().describe("The diff contents for the file"),
                    }),
                  )
                  .describe("A list of files changed in the commit"),
              })
              .describe("Commit contents"),
          ];
          const errors = schemas.reduce<z.ZodError[]>(
            (errors, schema) => (result => (result.error ? [...errors, result.error] : errors))(schema.safeParse(x)),
            [],
          );
          if (schemas.length - errors.length !== 1) {
            ctx.addIssue({
              path: ctx.path,
              code: "invalid_union",
              unionErrors: errors,
              message: "Invalid input: Should pass single schema",
            });
          }
        }),
      }),
    )
    .describe("A list of search results that match the query")
    .optional(),
});

export type gitlabSearchGroupOutputType = z.infer<typeof gitlabSearchGroupOutputSchema>;
export type gitlabSearchGroupFunction = ActionFunction<
  gitlabSearchGroupParamsType,
  AuthParamsType,
  gitlabSearchGroupOutputType
>;

export const gitlabGetFileContentParamsSchema = z.object({
  project_id: z.coerce.number().describe("Numeric project ID in GitLab (unique per project)"),
  path: z.string().describe("The file path to get content from (e.g., src/index.js)"),
  ref: z
    .string()
    .describe("Branch, tag, or commit to get the file from (defaults to HEAD, the repo’s default branch)")
    .optional(),
});

export type gitlabGetFileContentParamsType = z.infer<typeof gitlabGetFileContentParamsSchema>;

export const gitlabGetFileContentOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file"),
        url: z.string().describe("The url of the file"),
        contents: z.object({
          content: z.string().describe("The decoded file content as a string"),
          size: z.coerce.number().describe("The size of the file in bytes"),
          name: z.string().describe("The name of the file"),
          htmlUrl: z.string().describe("The URL of the file in the GitLab UI"),
        }),
      }),
    )
    .describe("The results of the file content")
    .optional(),
});

export type gitlabGetFileContentOutputType = z.infer<typeof gitlabGetFileContentOutputSchema>;
export type gitlabGetFileContentFunction = ActionFunction<
  gitlabGetFileContentParamsType,
  AuthParamsType,
  gitlabGetFileContentOutputType
>;

export const gitlabGetMergeRequestParamsSchema = z.object({
  project_id: z.coerce
    .number()
    .describe("Numeric project ID in GitLab (unique per project). Either this or the project path is required.")
    .optional(),
  project_path: z
    .string()
    .describe(
      'The path of the project to search in. Either this or the project ID is required. This is the path of the project in the GitLab URL (e.g., "my-group/my-project").',
    )
    .optional(),
  mr_iid: z.string().describe("The internal ID of the merge request"),
});

export type gitlabGetMergeRequestParamsType = z.infer<typeof gitlabGetMergeRequestParamsSchema>;

export const gitlabGetMergeRequestOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("The error that occurred if the operation was not successful").optional(),
  results: z
    .array(
      z.object({
        metadata: z.object({
          iid: z.coerce.number().describe("The internal ID of the merge request"),
          id: z.coerce.number().describe("The ID of the merge request"),
          project_id: z.coerce.number().describe("The ID of the project the merge request belongs to"),
          title: z.string().describe("The title of the merge request"),
          description: z.string().describe("The description of the merge request"),
          state: z.string().describe("The state of the merge request"),
          merged: z.boolean().describe("Whether the merge request has been merged"),
          sha: z.string().describe("The SHA of the merge request"),
          web_url: z.string().describe("The URL of the merge request"),
          source_branch: z.string().describe("The source branch of the merge request"),
          target_branch: z.string().describe("The target branch of the merge request"),
          source_sha: z.string().describe("The source SHA of the merge request"),
          target_sha: z.string().describe("The target SHA of the merge request").optional(),
          diff_refs: z.object({
            base_sha: z.string().describe("The base SHA of the merge request"),
            head_sha: z.string().describe("The head SHA of the merge request"),
          }),
          author: z.object({
            id: z.coerce.number().describe("The ID of the author"),
            name: z.string().describe("The name of the author"),
            username: z.string().describe("The username of the author"),
          }),
        }),
        changes: z
          .array(
            z.object({
              old_path: z.string().describe("The old path of the change"),
              new_path: z.string().describe("The new path of the change"),
              new_file: z.boolean().describe("Whether the change is a new file"),
              renamed_file: z.boolean().describe("Whether the change is a renamed file"),
              deleted_file: z.boolean().describe("Whether the change is a deleted file"),
              diff: z.string().describe("The diff of the change"),
            }),
          )
          .describe("A list of changes in the merge request"),
        commits: z
          .array(
            z.object({
              id: z.string().describe("The full SHA of the commit"),
              title: z.string().describe("The title of the commit"),
              message: z.string().describe("The message of the commit"),
              author_name: z.string().describe("The name of the commit author"),
              author_email: z.string().describe("The email of the commit author"),
              created_at: z.string().describe("The date/time the commit was created"),
            }),
          )
          .describe("A list of commits in the merge request"),
      }),
    )
    .describe("The results of the merge request")
    .optional(),
});

export type gitlabGetMergeRequestOutputType = z.infer<typeof gitlabGetMergeRequestOutputSchema>;
export type gitlabGetMergeRequestFunction = ActionFunction<
  gitlabGetMergeRequestParamsType,
  AuthParamsType,
  gitlabGetMergeRequestOutputType
>;

export const gitlabListDirectoryParamsSchema = z.object({
  group: z.string().describe('The group or namespace that owns the project (e.g., "my-group" or "org/subgroup")'),
  project: z.string().describe('The name of the GitLab project (e.g., "my-repo")'),
  path: z.string().describe("The path to list directory contents from (empty string for root)"),
  ref: z.string().describe('The branch, tag, or commit (defaults to "main")').optional(),
});

export type gitlabListDirectoryParamsType = z.infer<typeof gitlabListDirectoryParamsSchema>;

export const gitlabListDirectoryOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  results: z
    .array(
      z.object({
        name: z.string().describe("The name of the file or directory"),
        url: z.string().describe("The URL of the file or directory"),
        contents: z
          .object({
            name: z.string().describe("The name of the file or directory"),
            path: z.string().describe("The path of the file or directory"),
            type: z.string().describe('The type of the entry (either "blob" for file or "tree" for directory)'),
            size: z.coerce
              .number()
              .describe("The size of the file in bytes (only for blobs; omitted or 0 for trees)")
              .optional(),
            htmlUrl: z.string().describe("The URL of the file or folder in the GitLab UI"),
          })
          .describe("The contents of the directory"),
      }),
    )
    .describe("Array of directory contents")
    .optional(),
});

export type gitlabListDirectoryOutputType = z.infer<typeof gitlabListDirectoryOutputSchema>;
export type gitlabListDirectoryFunction = ActionFunction<
  gitlabListDirectoryParamsType,
  AuthParamsType,
  gitlabListDirectoryOutputType
>;

export const linearGetIssuesParamsSchema = z.object({
  query: z.string().describe("Optional query string to filter issues").optional(),
  maxResults: z.coerce.number().describe("Optional limit to number of results").optional(),
});

export type linearGetIssuesParamsType = z.infer<typeof linearGetIssuesParamsSchema>;

export const linearGetIssuesOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  issues: z
    .array(
      z.object({
        id: z.string().describe("The issue ID").optional(),
        title: z.string().describe("The issue title").optional(),
        labels: z.array(z.string()).describe("The issue labels").optional(),
        state: z.string().describe("The issue state").optional(),
        assignee: z
          .object({
            id: z.string().describe("The assignee ID").optional(),
            name: z.string().describe("The assignee name").optional(),
          })
          .describe("The issue assignee")
          .optional(),
        due_date: z.string().describe("The issue due date").optional(),
        project: z
          .object({
            id: z.string().describe("The project ID").optional(),
            name: z.string().describe("The project name").optional(),
          })
          .describe("The project the issue belongs to")
          .optional(),
        team: z
          .object({
            id: z.string().describe("The team ID").optional(),
            name: z.string().describe("The team name").optional(),
          })
          .describe("The team the issue belongs to")
          .optional(),
        url: z.string().describe("The issue URL").optional(),
        comments: z
          .array(
            z.object({
              author_name: z.string().describe("The comment author name").optional(),
              comment: z.string().describe("The comment content").optional(),
            }),
          )
          .describe("The issue comments")
          .optional(),
      }),
    )
    .describe("List of issues matching the query")
    .optional(),
});

export type linearGetIssuesOutputType = z.infer<typeof linearGetIssuesOutputSchema>;
export type linearGetIssuesFunction = ActionFunction<
  linearGetIssuesParamsType,
  AuthParamsType,
  linearGetIssuesOutputType
>;

export const linearGetIssueDetailsParamsSchema = z.object({
  issueId: z.string().describe("The ID of the Linear issue to retrieve"),
});

export type linearGetIssueDetailsParamsType = z.infer<typeof linearGetIssueDetailsParamsSchema>;

export const linearGetIssueDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  issue: z
    .object({
      id: z.string().describe("The issue ID").optional(),
      title: z.string().describe("The issue title").optional(),
      description: z.string().describe("The issue description").optional(),
      state: z.string().describe("The issue state").optional(),
      assignee: z
        .object({
          id: z.string().describe("The assignee ID").optional(),
          name: z.string().describe("The assignee name").optional(),
        })
        .describe("The issue assignee")
        .optional(),
      creator: z
        .object({
          id: z.string().describe("The creator ID").optional(),
          name: z.string().describe("The creator name").optional(),
        })
        .describe("The issue creator")
        .optional(),
      team: z
        .object({
          id: z.string().describe("The team ID").optional(),
          name: z.string().describe("The team name").optional(),
        })
        .describe("The team the issue belongs to")
        .optional(),
      project: z
        .object({
          id: z.string().describe("The project ID").optional(),
          name: z.string().describe("The project name").optional(),
        })
        .describe("The project the issue belongs to")
        .optional(),
      priority: z.coerce.number().describe("The issue priority (0-4)").optional(),
      estimate: z.coerce.number().describe("The issue estimate in story points").optional(),
      dueDate: z.string().describe("The issue due date").optional(),
      createdAt: z.string().describe("When the issue was created").optional(),
      updatedAt: z.string().describe("When the issue was last updated").optional(),
      labels: z.array(z.string()).describe("The issue labels").optional(),
      url: z.string().describe("The issue URL").optional(),
      comments: z
        .array(
          z.object({
            author_name: z.string().describe("The comment author name").optional(),
            comment: z.string().describe("The comment content").optional(),
          }),
        )
        .describe("The issue comments")
        .optional(),
      content: z.string().describe("The issue content").optional(),
    })
    .describe("The issue details")
    .optional(),
});

export type linearGetIssueDetailsOutputType = z.infer<typeof linearGetIssueDetailsOutputSchema>;
export type linearGetIssueDetailsFunction = ActionFunction<
  linearGetIssueDetailsParamsType,
  AuthParamsType,
  linearGetIssueDetailsOutputType
>;

export const linearGetProjectsParamsSchema = z.object({});

export type linearGetProjectsParamsType = z.infer<typeof linearGetProjectsParamsSchema>;

export const linearGetProjectsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  projects: z
    .array(
      z.object({
        id: z.string().describe("The project ID").optional(),
        name: z.string().describe("The project name").optional(),
        status: z.string().describe("The project status").optional(),
        labels: z.array(z.string()).describe("The project labels").optional(),
        content: z.string().describe("The project content").optional(),
        description: z.string().describe("The project description").optional(),
        creator: z
          .object({
            id: z.string().describe("The creator ID").optional(),
            name: z.string().describe("The creator name").optional(),
          })
          .describe("The project creator")
          .optional(),
        lead: z
          .object({
            id: z.string().describe("The lead ID").optional(),
            name: z.string().describe("The lead name").optional(),
          })
          .describe("The project lead")
          .optional(),
        progress: z.coerce.number().describe("The project progress percentage").optional(),
        url: z.string().describe("The project URL").optional(),
      }),
    )
    .describe("List of all projects")
    .optional(),
});

export type linearGetProjectsOutputType = z.infer<typeof linearGetProjectsOutputSchema>;
export type linearGetProjectsFunction = ActionFunction<
  linearGetProjectsParamsType,
  AuthParamsType,
  linearGetProjectsOutputType
>;

export const linearGetProjectDetailsParamsSchema = z.object({
  projectId: z.string().describe("The ID of the Linear project to retrieve"),
});

export type linearGetProjectDetailsParamsType = z.infer<typeof linearGetProjectDetailsParamsSchema>;

export const linearGetProjectDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  project: z
    .object({
      id: z.string().describe("The project ID").optional(),
      name: z.string().describe("The project name").optional(),
      description: z.string().describe("The project description").optional(),
      state: z.string().describe("The project state").optional(),
      progress: z.coerce.number().describe("The project progress percentage").optional(),
      targetDate: z.string().describe("The project target date").optional(),
      createdAt: z.string().describe("When the project was created").optional(),
      updatedAt: z.string().describe("When the project was last updated").optional(),
      lead: z
        .object({
          id: z.string().describe("The lead ID").optional(),
          name: z.string().describe("The lead name").optional(),
        })
        .describe("The project lead")
        .optional(),
      team: z
        .object({
          id: z.string().describe("The team ID").optional(),
          name: z.string().describe("The team name").optional(),
        })
        .describe("The team the project belongs to")
        .optional(),
      issues: z
        .array(
          z.object({
            id: z.string().describe("The issue ID").optional(),
            name: z.string().describe("The issue name").optional(),
          }),
        )
        .describe("The issues in the project")
        .optional(),
      url: z.string().describe("The project URL").optional(),
      updates: z
        .array(
          z.object({
            id: z.string().describe("The update ID").optional(),
            content: z.string().describe("The update content").optional(),
            author_name: z.string().describe("The update author name").optional(),
            created_at: z.string().describe("When the update was created").optional(),
          }),
        )
        .describe("The project updates")
        .optional(),
      content: z.string().describe("The project content").optional(),
    })
    .describe("The project details")
    .optional(),
});

export type linearGetProjectDetailsOutputType = z.infer<typeof linearGetProjectDetailsOutputSchema>;
export type linearGetProjectDetailsFunction = ActionFunction<
  linearGetProjectDetailsParamsType,
  AuthParamsType,
  linearGetProjectDetailsOutputType
>;

export const linearGetTeamDetailsParamsSchema = z.object({
  teamId: z.string().describe("The ID of the Linear team to retrieve"),
});

export type linearGetTeamDetailsParamsType = z.infer<typeof linearGetTeamDetailsParamsSchema>;

export const linearGetTeamDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  team: z
    .object({
      id: z.string().describe("The team ID").optional(),
      name: z.string().describe("The team name").optional(),
      identifier: z.string().describe("Used to identify issues from this team").optional(),
      members: z
        .array(z.object({ id: z.string().optional(), name: z.string().optional(), email: z.string().optional() }))
        .describe("The team members")
        .optional(),
    })
    .describe("The team details")
    .optional(),
});

export type linearGetTeamDetailsOutputType = z.infer<typeof linearGetTeamDetailsOutputSchema>;
export type linearGetTeamDetailsFunction = ActionFunction<
  linearGetTeamDetailsParamsType,
  AuthParamsType,
  linearGetTeamDetailsOutputType
>;

export const linearGetTeamsParamsSchema = z.object({});

export type linearGetTeamsParamsType = z.infer<typeof linearGetTeamsParamsSchema>;

export const linearGetTeamsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  teams: z
    .array(
      z.object({
        id: z.string().describe("The team ID").optional(),
        name: z.string().describe("The team name").optional(),
      }),
    )
    .describe("List of all teams")
    .optional(),
});

export type linearGetTeamsOutputType = z.infer<typeof linearGetTeamsOutputSchema>;
export type linearGetTeamsFunction = ActionFunction<linearGetTeamsParamsType, AuthParamsType, linearGetTeamsOutputType>;

export const linearCreateIssueParamsSchema = z.object({
  title: z.string().describe("The title of the issue to create"),
  description: z.string().describe("The description of the issue in markdown format").optional(),
  teamId: z.string().describe("The ID of the team to create the issue for"),
  assigneeId: z.string().describe("The ID of the user to assign the issue to").optional(),
  priority: z.coerce
    .number()
    .describe("The priority of the issue: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low")
    .optional(),
  projectId: z.string().describe("The ID of the project to associate the issue with").optional(),
  dueDate: z.string().describe("The due date of the issue in ISO 8601 format (e.g. 2024-12-31)").optional(),
  labelIds: z.array(z.string()).describe("Array of label IDs to apply to the issue").optional(),
  estimate: z.coerce.number().describe("The estimate in story points for the issue").optional(),
});

export type linearCreateIssueParamsType = z.infer<typeof linearCreateIssueParamsSchema>;

export const linearCreateIssueOutputSchema = z.object({
  success: z.boolean().describe("Whether the issue was created successfully"),
  error: z.string().describe("Error message if the issue creation failed").optional(),
  issue: z
    .object({
      id: z.string().describe("The created issue ID").optional(),
      title: z.string().describe("The created issue title").optional(),
      url: z.string().describe("The URL of the created issue").optional(),
      identifier: z.string().describe("The issue identifier (e.g. ENG-123)").optional(),
    })
    .describe("The created issue details")
    .optional(),
});

export type linearCreateIssueOutputType = z.infer<typeof linearCreateIssueOutputSchema>;
export type linearCreateIssueFunction = ActionFunction<
  linearCreateIssueParamsType,
  AuthParamsType,
  linearCreateIssueOutputType
>;

export const hubspotGetContactsParamsSchema = z.object({
  query: z
    .string()
    .describe("Optional keyword search query to filter contacts by name, email, or other properties")
    .optional(),
  limit: z.coerce.number().describe("Maximum number of contacts to return (default 100, max 100)").optional(),
});

export type hubspotGetContactsParamsType = z.infer<typeof hubspotGetContactsParamsSchema>;

export const hubspotGetContactsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  contacts: z
    .array(
      z.object({
        id: z.string().describe("The contact ID").optional(),
        email: z.string().describe("Contact email address").optional(),
        firstname: z.string().describe("Contact first name").optional(),
        lastname: z.string().describe("Contact last name").optional(),
        createdate: z.string().describe("When the contact was created").optional(),
      }),
    )
    .describe("List of contacts matching the search criteria")
    .optional(),
});

export type hubspotGetContactsOutputType = z.infer<typeof hubspotGetContactsOutputSchema>;
export type hubspotGetContactsFunction = ActionFunction<
  hubspotGetContactsParamsType,
  AuthParamsType,
  hubspotGetContactsOutputType
>;

export const hubspotGetContactDetailsParamsSchema = z.object({
  contactId: z
    .string()
    .describe(
      "The ID of the HubSpot contact to retrieve. If you view the contact online, the url contains record/0-1/{contactId}/.",
    ),
});

export type hubspotGetContactDetailsParamsType = z.infer<typeof hubspotGetContactDetailsParamsSchema>;

export const hubspotGetContactDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  contact: z
    .object({
      id: z.string().describe("The contact ID").optional(),
      email: z.string().describe("Contact email address").optional(),
      firstname: z.string().describe("Contact first name").optional(),
      lastname: z.string().describe("Contact last name").optional(),
      company: z.string().describe("Contact company").optional(),
      phone: z.string().describe("Contact phone number").optional(),
      address: z.string().describe("Contact address").optional(),
      city: z.string().describe("Contact city").optional(),
      state: z.string().describe("Contact state").optional(),
      zip: z.string().describe("Contact zip code").optional(),
      country: z.string().describe("Contact country").optional(),
      lifecyclestage: z.string().describe("Contact lifecycle stage").optional(),
      leadstatus: z.string().describe("Contact lead status").optional(),
      createdAt: z.string().describe("When the contact was created").optional(),
      updatedAt: z.string().describe("When the contact was last updated").optional(),
      archived: z.boolean().describe("Whether the contact is archived").optional(),
    })
    .describe("The contact details")
    .optional(),
});

export type hubspotGetContactDetailsOutputType = z.infer<typeof hubspotGetContactDetailsOutputSchema>;
export type hubspotGetContactDetailsFunction = ActionFunction<
  hubspotGetContactDetailsParamsType,
  AuthParamsType,
  hubspotGetContactDetailsOutputType
>;

export const hubspotGetCompaniesParamsSchema = z.object({
  query: z
    .string()
    .describe("Optional keyword search query to filter companies by name, domain, or other properties")
    .optional(),
  limit: z.coerce.number().describe("Maximum number of companies to return (default 100, max 100)").optional(),
});

export type hubspotGetCompaniesParamsType = z.infer<typeof hubspotGetCompaniesParamsSchema>;

export const hubspotGetCompaniesOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  companies: z
    .array(
      z.object({
        id: z.string().describe("The company ID").optional(),
        name: z.string().describe("Company name").optional(),
        domain: z.string().describe("Company domain").optional(),
        createdAt: z.string().describe("When the company was created").optional(),
      }),
    )
    .describe("List of companies matching the search criteria")
    .optional(),
});

export type hubspotGetCompaniesOutputType = z.infer<typeof hubspotGetCompaniesOutputSchema>;
export type hubspotGetCompaniesFunction = ActionFunction<
  hubspotGetCompaniesParamsType,
  AuthParamsType,
  hubspotGetCompaniesOutputType
>;

export const hubspotGetCompanyDetailsParamsSchema = z.object({
  companyId: z
    .string()
    .describe(
      "The ID of the HubSpot company to retrieve. If you view the company online, the url contains record/0-2/{companyId}/.",
    ),
});

export type hubspotGetCompanyDetailsParamsType = z.infer<typeof hubspotGetCompanyDetailsParamsSchema>;

export const hubspotGetCompanyDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  company: z
    .object({
      id: z.string().describe("The company ID").optional(),
      name: z.string().describe("Company name").optional(),
      domain: z.string().describe("Company domain").optional(),
      industry: z.string().describe("Company industry").optional(),
      phone: z.string().describe("Company phone number").optional(),
      address: z.string().describe("Company address").optional(),
      city: z.string().describe("Company city").optional(),
      state: z.string().describe("Company state").optional(),
      zip: z.string().describe("Company zip code").optional(),
      country: z.string().describe("Company country").optional(),
      website: z.string().describe("Company website").optional(),
      createdAt: z.string().describe("When the company was created").optional(),
      updatedAt: z.string().describe("When the company was last updated").optional(),
      archived: z.boolean().describe("Whether the company is archived").optional(),
    })
    .describe("The company details")
    .optional(),
});

export type hubspotGetCompanyDetailsOutputType = z.infer<typeof hubspotGetCompanyDetailsOutputSchema>;
export type hubspotGetCompanyDetailsFunction = ActionFunction<
  hubspotGetCompanyDetailsParamsType,
  AuthParamsType,
  hubspotGetCompanyDetailsOutputType
>;

export const hubspotGetDealsParamsSchema = z.object({
  query: z.string().describe("Optional search query to filter deals by name, stage, or other properties").optional(),
  limit: z.coerce.number().describe("Maximum number of deals to return (default 100, max 100)").optional(),
});

export type hubspotGetDealsParamsType = z.infer<typeof hubspotGetDealsParamsSchema>;

export const hubspotGetDealsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  deals: z
    .array(
      z.object({
        id: z.string().describe("The deal ID").optional(),
        dealname: z.string().describe("Deal name").optional(),
        amount: z.string().describe("Deal amount").optional(),
        dealstage: z.string().describe("Deal stage").optional(),
        createdAt: z.string().describe("When the deal was created").optional(),
      }),
    )
    .describe("List of deals matching the search criteria")
    .optional(),
});

export type hubspotGetDealsOutputType = z.infer<typeof hubspotGetDealsOutputSchema>;
export type hubspotGetDealsFunction = ActionFunction<
  hubspotGetDealsParamsType,
  AuthParamsType,
  hubspotGetDealsOutputType
>;

export const hubspotGetDealDetailsParamsSchema = z.object({
  dealId: z
    .string()
    .describe(
      "The ID of the HubSpot deal to retrieve. If you view the deal online, the url contains record/0-3/{dealId}/.",
    ),
});

export type hubspotGetDealDetailsParamsType = z.infer<typeof hubspotGetDealDetailsParamsSchema>;

export const hubspotGetDealDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  deal: z
    .object({
      id: z.string().describe("The deal ID").optional(),
      dealname: z.string().describe("Deal name").optional(),
      description: z.string().describe("Description of deal").optional(),
      amount: z.string().describe("Deal amount").optional(),
      dealstage: z.string().describe("Deal stage").optional(),
      pipeline: z.string().describe("Pipeline").optional(),
      dealtype: z.string().describe("Deal type").optional(),
      closedate: z.string().describe("Close date").optional(),
      createdAt: z.string().describe("When the deal was created").optional(),
      updatedAt: z.string().describe("When the deal was last updated").optional(),
      ownerId: z.string().describe("Deal owner ID").optional(),
      archived: z.boolean().describe("Whether the deal is archived").optional(),
    })
    .describe("The deal details")
    .optional(),
});

export type hubspotGetDealDetailsOutputType = z.infer<typeof hubspotGetDealDetailsOutputSchema>;
export type hubspotGetDealDetailsFunction = ActionFunction<
  hubspotGetDealDetailsParamsType,
  AuthParamsType,
  hubspotGetDealDetailsOutputType
>;

export const hubspotGetTicketsParamsSchema = z.object({
  query: z
    .string()
    .describe("Optional search query to filter tickets by subject, status, or other properties")
    .optional(),
  limit: z.coerce.number().describe("Maximum number of tickets to return (default 100, max 100)").optional(),
});

export type hubspotGetTicketsParamsType = z.infer<typeof hubspotGetTicketsParamsSchema>;

export const hubspotGetTicketsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  tickets: z
    .array(
      z.object({
        id: z.string().describe("The ticket ID").optional(),
        subject: z.string().describe("Ticket subject").optional(),
        status: z.string().describe("Ticket status").optional(),
        createdAt: z.string().describe("When the ticket was created").optional(),
      }),
    )
    .describe("List of tickets matching the search criteria")
    .optional(),
});

export type hubspotGetTicketsOutputType = z.infer<typeof hubspotGetTicketsOutputSchema>;
export type hubspotGetTicketsFunction = ActionFunction<
  hubspotGetTicketsParamsType,
  AuthParamsType,
  hubspotGetTicketsOutputType
>;

export const hubspotGetTicketDetailsParamsSchema = z.object({
  ticketId: z
    .string()
    .describe(
      "The ID of the HubSpot ticket to retrieve. If you view the ticket online, the url contains record/0-5/{ticketId}/.",
    ),
});

export type hubspotGetTicketDetailsParamsType = z.infer<typeof hubspotGetTicketDetailsParamsSchema>;

export const hubspotGetTicketDetailsOutputSchema = z.object({
  success: z.boolean().describe("Whether the operation was successful"),
  error: z.string().describe("Error message if the operation failed").optional(),
  ticket: z
    .object({
      id: z.string().describe("The ticket ID").optional(),
      subject: z.string().describe("Ticket subject").optional(),
      content: z.string().describe("Ticket content/description").optional(),
      pipeline: z.string().describe("Pipeline").optional(),
      status: z.string().describe("Ticket status").optional(),
      priority: z.string().describe("Ticket priority").optional(),
      createdAt: z.string().describe("When the ticket was created").optional(),
      updatedAt: z.string().describe("When the ticket was last updated").optional(),
      ownerId: z.string().describe("Ticket owner id").optional(),
      archived: z.boolean().describe("Whether the ticket is archived").optional(),
    })
    .describe("The ticket details")
    .optional(),
});

export type hubspotGetTicketDetailsOutputType = z.infer<typeof hubspotGetTicketDetailsOutputSchema>;
export type hubspotGetTicketDetailsFunction = ActionFunction<
  hubspotGetTicketDetailsParamsType,
  AuthParamsType,
  hubspotGetTicketDetailsOutputType
>;

export const smartsheetListSheetsParamsSchema = z.object({});

export type smartsheetListSheetsParamsType = z.infer<typeof smartsheetListSheetsParamsSchema>;

export const smartsheetListSheetsOutputSchema = z.object({
  success: z.boolean().describe("Whether the sheets were successfully listed"),
  error: z.string().describe("Error message if the operation failed").optional(),
  sheets: z
    .array(
      z.object({
        id: z.string().describe("The sheet ID, passed as sheetId to other Smartsheet actions").optional(),
        name: z.string().describe("The sheet name").optional(),
        permalink: z.string().describe("URL to open the sheet in Smartsheet").optional(),
      }),
    )
    .describe("The sheets the user has access to")
    .optional(),
});

export type smartsheetListSheetsOutputType = z.infer<typeof smartsheetListSheetsOutputSchema>;
export type smartsheetListSheetsFunction = ActionFunction<
  smartsheetListSheetsParamsType,
  AuthParamsType,
  smartsheetListSheetsOutputType
>;

export const smartsheetGetSheetRowsParamsSchema = z.object({
  sheetId: z
    .string()
    .describe("The ID of the sheet to read. Obtain this from the listSheets action or from the user; do not guess it."),
});

export type smartsheetGetSheetRowsParamsType = z.infer<typeof smartsheetGetSheetRowsParamsSchema>;

export const smartsheetGetSheetRowsOutputSchema = z.object({
  success: z.boolean().describe("Whether the sheet was successfully retrieved"),
  error: z.string().describe("Error message if the operation failed").optional(),
  sheet: z
    .object({
      id: z.string().describe("The sheet ID").optional(),
      name: z.string().describe("The sheet name").optional(),
      permalink: z.string().describe("URL to open the sheet in Smartsheet").optional(),
      columns: z
        .array(
          z.object({
            id: z.string().describe("The column ID").optional(),
            title: z
              .string()
              .describe(
                "The column title. Use these exact titles as keys in the cells parameter of addRowToSheet and updateRow.",
              )
              .optional(),
            type: z
              .string()
              .describe("The column type (e.g. TEXT_NUMBER, PICKLIST, DATE, CHECKBOX, CONTACT_LIST)")
              .optional(),
            options: z.array(z.string()).describe("The valid values for PICKLIST columns").optional(),
          }),
        )
        .describe("The sheet's columns, in display order")
        .optional(),
      rows: z
        .array(
          z.object({
            id: z.string().describe("The row ID, passed as rowId to the updateRow action").optional(),
            rowNumber: z.coerce.number().describe("The row's position in the sheet, starting at 1").optional(),
            cells: z.object({}).catchall(z.any()).describe("The row's cell values, keyed by column title").optional(),
          }),
        )
        .describe("The sheet's rows")
        .optional(),
    })
    .describe("The sheet's columns and rows")
    .optional(),
});

export type smartsheetGetSheetRowsOutputType = z.infer<typeof smartsheetGetSheetRowsOutputSchema>;
export type smartsheetGetSheetRowsFunction = ActionFunction<
  smartsheetGetSheetRowsParamsType,
  AuthParamsType,
  smartsheetGetSheetRowsOutputType
>;

export const smartsheetAddRowToSheetParamsSchema = z.object({
  sheetId: z
    .string()
    .describe(
      "The ID of the sheet to add the row to. Obtain this from the listSheets action or from the user; do not guess it.",
    ),
  cells: z
    .object({})
    .catchall(z.any())
    .describe(
      'The new row\'s cell values, keyed by column title exactly as returned by getSheetRows, e.g. {"Task Name": "Review budget", "Status": "In Progress"}. Values may be strings, numbers, or booleans.',
    ),
  toTop: z
    .boolean()
    .describe("If true, the row is added to the top of the sheet. Defaults to false (added to the bottom).")
    .optional(),
});

export type smartsheetAddRowToSheetParamsType = z.infer<typeof smartsheetAddRowToSheetParamsSchema>;

export const smartsheetAddRowToSheetOutputSchema = z.object({
  success: z.boolean().describe("Whether the row was successfully added"),
  error: z.string().describe("Error message if the operation failed").optional(),
  rowId: z.string().describe("The ID of the newly created row").optional(),
});

export type smartsheetAddRowToSheetOutputType = z.infer<typeof smartsheetAddRowToSheetOutputSchema>;
export type smartsheetAddRowToSheetFunction = ActionFunction<
  smartsheetAddRowToSheetParamsType,
  AuthParamsType,
  smartsheetAddRowToSheetOutputType
>;

export const smartsheetUpdateRowParamsSchema = z.object({
  sheetId: z
    .string()
    .describe(
      "The ID of the sheet containing the row. Obtain this from the listSheets action or from the user; do not guess it.",
    ),
  rowId: z.string().describe("The ID of the row to update, as returned by the getSheetRows action"),
  cells: z
    .object({})
    .catchall(z.any())
    .describe(
      'The cell values to change, keyed by column title exactly as returned by getSheetRows, e.g. {"Status": "Complete"}. Columns not included are left unchanged. Values may be strings, numbers, or booleans.',
    ),
});

export type smartsheetUpdateRowParamsType = z.infer<typeof smartsheetUpdateRowParamsSchema>;

export const smartsheetUpdateRowOutputSchema = z.object({
  success: z.boolean().describe("Whether the row was successfully updated"),
  error: z.string().describe("Error message if the operation failed").optional(),
  rowId: z.string().describe("The ID of the updated row").optional(),
});

export type smartsheetUpdateRowOutputType = z.infer<typeof smartsheetUpdateRowOutputSchema>;
export type smartsheetUpdateRowFunction = ActionFunction<
  smartsheetUpdateRowParamsType,
  AuthParamsType,
  smartsheetUpdateRowOutputType
>;

export const servicenowGetRecordsByQueryParamsSchema = z.object({
  tableName: z
    .string()
    .describe("The ServiceNow table to query (e.g. incident, change_request, sc_request, sys_user, kb_knowledge)"),
  query: z
    .string()
    .describe(
      'ServiceNow encoded query string (sysparm_query) — NOT SQL, JQL, or natural language. Conditions are joined with ^ for AND and ^OR for OR, with no spaces around the ^. Format examples: field=value, field!=value, field>value, fieldLIKEvalue, fieldISEMPTY. Sort with ^ORDERBY<field> (ascending) or ^ORDERBYDESC<field> (descending). Example: "active=true^priority=1^ORDERBYDESCsys_created_on" means active records with priority 1, sorted by most recently created first. If omitted, records are returned unfiltered up to the limit.\n',
    )
    .optional(),
  fields: z
    .array(z.string())
    .describe("Field names to return for each record (sysparm_fields). All fields are returned if omitted.")
    .optional(),
  limit: z.coerce.number().describe("Maximum number of records to return (defaults to 25)").optional(),
  offset: z.coerce.number().describe("Number of records to skip, for pagination (defaults to 0)").optional(),
  includeDisplayValues: z
    .boolean()
    .describe(
      'If false (default), each field is returned as a plain scalar value (e.g. active: true, priority: "1"). If true, every field is instead returned as an object {value: "<raw value>", display_value: "<human-readable value>"} — useful for reference fields like assigned_to, where value is a sys_id and display_value is the user\'s name.\n',
    )
    .optional(),
});

export type servicenowGetRecordsByQueryParamsType = z.infer<typeof servicenowGetRecordsByQueryParamsSchema>;

export const servicenowGetRecordsByQueryOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was successful"),
  records: z.array(z.object({}).catchall(z.any())).describe("The records matching the query").optional(),
  error: z.string().describe("Error message if the query failed").optional(),
});

export type servicenowGetRecordsByQueryOutputType = z.infer<typeof servicenowGetRecordsByQueryOutputSchema>;
export type servicenowGetRecordsByQueryFunction = ActionFunction<
  servicenowGetRecordsByQueryParamsType,
  AuthParamsType,
  servicenowGetRecordsByQueryOutputType
>;

export const servicenowGetIncidentsParamsSchema = z.object({
  query: z
    .string()
    .describe(
      'Optional additional ServiceNow encoded query (sysparm_query) ANDed onto the base incident lookup — NOT SQL, JQL, or natural language. Conditions are joined with ^ for AND and ^OR for OR, with no spaces around the ^. Example: "priority=1^state!=7" for open, priority-1 incidents. Leave empty to return all incidents up to the limit.\n',
    )
    .optional(),
  additionalFields: z
    .array(z.string())
    .describe(
      'Extra ServiceNow field technical names to fetch for instance-specific/custom fields not covered by the standard output (e.g. a custom "Program Office" field). Values are returned per record under extraFields, keyed by the field name given here.\n',
    )
    .optional(),
  limit: z.coerce.number().describe("Maximum number of incidents to return (defaults to 25)").optional(),
  offset: z.coerce.number().describe("Number of records to skip, for pagination (defaults to 0)").optional(),
});

export type servicenowGetIncidentsParamsType = z.infer<typeof servicenowGetIncidentsParamsSchema>;

export const servicenowGetIncidentsOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was successful"),
  records: z
    .array(
      z.object({
        number: z.string().describe("The incident ticket number (e.g. INC0010023)").optional(),
        caller: z.string().describe("The name of the person who reported the incident").optional(),
        assignee: z.string().describe("The name of the person assigned to the incident").optional(),
        assignmentGroup: z.string().describe("The name of the group assigned to the incident").optional(),
        shortDescription: z.string().describe("The short description of the incident").optional(),
        description: z.string().describe("The full description of the incident").optional(),
        state: z.string().describe("The current state of the incident").optional(),
        incidentState: z
          .string()
          .describe("The current incident-specific state (legacy field on some instances; may be absent)")
          .optional(),
        priority: z.string().describe("The priority of the incident").optional(),
        impact: z.string().describe("The impact of the incident").optional(),
        urgency: z.string().describe("The urgency of the incident").optional(),
        openedAt: z.string().describe("The date and time the incident was opened").optional(),
        updatedAt: z.string().describe("The date and time the incident was last updated").optional(),
        closedAt: z
          .string()
          .describe("The date and time the incident was closed or completed, if applicable")
          .optional(),
        workNotes: z.string().describe("Internal work notes on the incident").optional(),
        comments: z.string().describe("Additional (customer-visible) comments on the incident").optional(),
        timeToClosureMinutes: z.coerce
          .number()
          .describe("Minutes elapsed from opening to final closure, calculated from openedAt and closedAt")
          .optional(),
        extraFields: z
          .object({})
          .catchall(z.any())
          .describe("Values for any fields requested via the additionalFields parameter, keyed by field name")
          .optional(),
      }),
    )
    .describe("The incident records matching the query")
    .optional(),
  error: z.string().describe("Error message if the query failed").optional(),
});

export type servicenowGetIncidentsOutputType = z.infer<typeof servicenowGetIncidentsOutputSchema>;
export type servicenowGetIncidentsFunction = ActionFunction<
  servicenowGetIncidentsParamsType,
  AuthParamsType,
  servicenowGetIncidentsOutputType
>;

export const servicenowGetChangeRequestsParamsSchema = z.object({
  query: z
    .string()
    .describe(
      'Optional additional ServiceNow encoded query (sysparm_query) ANDed onto the base change request lookup — NOT SQL, JQL, or natural language. Conditions are joined with ^ for AND and ^OR for OR, with no spaces around the ^. Example: "priority=1^state!=3" for open, priority-1 change requests. Leave empty to return all change requests up to the limit.\n',
    )
    .optional(),
  additionalFields: z
    .array(z.string())
    .describe(
      'Extra ServiceNow field technical names to fetch for instance-specific/custom fields not covered by the standard output (e.g. a custom "Program Office" field). Values are returned per record under extraFields, keyed by the field name given here.\n',
    )
    .optional(),
  limit: z.coerce.number().describe("Maximum number of change requests to return (defaults to 25)").optional(),
  offset: z.coerce.number().describe("Number of records to skip, for pagination (defaults to 0)").optional(),
});

export type servicenowGetChangeRequestsParamsType = z.infer<typeof servicenowGetChangeRequestsParamsSchema>;

export const servicenowGetChangeRequestsOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was successful"),
  records: z
    .array(
      z.object({
        number: z.string().describe("The change request number (e.g. CHG0010023)").optional(),
        requestor: z.string().describe("The name of the person who requested the change").optional(),
        assignee: z.string().describe("The name of the person assigned to the change request").optional(),
        assignmentGroup: z.string().describe("The name of the group assigned to the change request").optional(),
        shortDescription: z.string().describe("The short description of the change request").optional(),
        description: z.string().describe("The full description of the change request").optional(),
        state: z.string().describe("The current state of the change request").optional(),
        priority: z.string().describe("The priority of the change request").optional(),
        impact: z.string().describe("The impact of the change request").optional(),
        urgency: z.string().describe("The urgency of the change request").optional(),
        openedAt: z.string().describe("The date and time the change request was opened").optional(),
        updatedAt: z.string().describe("The date and time the change request was last updated").optional(),
        closedAt: z
          .string()
          .describe("The date and time the change request was closed or completed, if applicable")
          .optional(),
        workNotes: z.string().describe("Internal work notes on the change request").optional(),
        comments: z.string().describe("Additional (customer-visible) comments on the change request").optional(),
        timeToClosureMinutes: z.coerce
          .number()
          .describe("Minutes elapsed from opening to final closure, calculated from openedAt and closedAt")
          .optional(),
        extraFields: z
          .object({})
          .catchall(z.any())
          .describe("Values for any fields requested via the additionalFields parameter, keyed by field name")
          .optional(),
      }),
    )
    .describe("The change request records matching the query")
    .optional(),
  error: z.string().describe("Error message if the query failed").optional(),
});

export type servicenowGetChangeRequestsOutputType = z.infer<typeof servicenowGetChangeRequestsOutputSchema>;
export type servicenowGetChangeRequestsFunction = ActionFunction<
  servicenowGetChangeRequestsParamsType,
  AuthParamsType,
  servicenowGetChangeRequestsOutputType
>;

export const servicenowGetSCTasksParamsSchema = z.object({
  query: z
    .string()
    .describe(
      'Optional additional ServiceNow encoded query (sysparm_query) ANDed onto the base SCTASK lookup — NOT SQL, JQL, or natural language. Conditions are joined with ^ for AND and ^OR for OR, with no spaces around the ^. Example: "priority=1^state!=3" for open, priority-1 SCTASKs. Leave empty to return all SCTASKs up to the limit.\n',
    )
    .optional(),
  additionalFields: z
    .array(z.string())
    .describe(
      'Extra ServiceNow field technical names to fetch for instance-specific/custom fields not covered by the standard output (e.g. a custom "Program Office" field). Values are returned per record under extraFields, keyed by the field name given here.\n',
    )
    .optional(),
  limit: z.coerce.number().describe("Maximum number of SCTASKs to return (defaults to 25)").optional(),
  offset: z.coerce.number().describe("Number of records to skip, for pagination (defaults to 0)").optional(),
});

export type servicenowGetSCTasksParamsType = z.infer<typeof servicenowGetSCTasksParamsSchema>;

export const servicenowGetSCTasksOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was successful"),
  records: z
    .array(
      z.object({
        number: z.string().describe("The SCTASK ticket number (e.g. SCTASK0010023)").optional(),
        ritmNumber: z
          .string()
          .describe("The number of the parent Requested Item (RITM) this SCTASK belongs to")
          .optional(),
        assignee: z.string().describe("The name of the person assigned to the SCTASK").optional(),
        assignmentGroup: z.string().describe("The name of the group assigned to the SCTASK").optional(),
        shortDescription: z.string().describe("The short description of the SCTASK").optional(),
        description: z.string().describe("The full description of the SCTASK").optional(),
        state: z.string().describe("The current state of the SCTASK").optional(),
        priority: z.string().describe("The priority of the SCTASK").optional(),
        openedAt: z.string().describe("The date and time the SCTASK was opened").optional(),
        updatedAt: z.string().describe("The date and time the SCTASK was last updated").optional(),
        closedAt: z.string().describe("The date and time the SCTASK was closed or completed, if applicable").optional(),
        workNotes: z.string().describe("Internal work notes on the SCTASK").optional(),
        comments: z.string().describe("Additional (customer-visible) comments on the SCTASK").optional(),
        timeToClosureMinutes: z.coerce
          .number()
          .describe("Minutes elapsed from opening to final closure, calculated from openedAt and closedAt")
          .optional(),
        extraFields: z
          .object({})
          .catchall(z.any())
          .describe("Values for any fields requested via the additionalFields parameter, keyed by field name")
          .optional(),
      }),
    )
    .describe("The SCTASK records matching the query")
    .optional(),
  error: z.string().describe("Error message if the query failed").optional(),
});

export type servicenowGetSCTasksOutputType = z.infer<typeof servicenowGetSCTasksOutputSchema>;
export type servicenowGetSCTasksFunction = ActionFunction<
  servicenowGetSCTasksParamsType,
  AuthParamsType,
  servicenowGetSCTasksOutputType
>;

export const servicenowGetVIPTicketsParamsSchema = z.object({
  ticketType: z.enum(["incident", "sc_task"]).describe("Which kind of ticket to look up VIP records for"),
  query: z
    .string()
    .describe(
      'Optional additional ServiceNow encoded query (sysparm_query) ANDed onto the base VIP lookup — NOT SQL, JQL, or natural language. Conditions are joined with ^ for AND and ^OR for OR, with no spaces around the ^. Example: "priority=1" to further narrow to priority-1 VIP tickets. Leave empty to return all VIP tickets of the given type up to the limit.\n',
    )
    .optional(),
  additionalFields: z
    .array(z.string())
    .describe(
      'Extra ServiceNow field technical names to fetch for instance-specific/custom fields not covered by the standard output (e.g. a custom "Program Office" field). Values are returned per record under extraFields, keyed by the field name given here.\n',
    )
    .optional(),
  limit: z.coerce.number().describe("Maximum number of VIP tickets to return (defaults to 25)").optional(),
  offset: z.coerce.number().describe("Number of records to skip, for pagination (defaults to 0)").optional(),
});

export type servicenowGetVIPTicketsParamsType = z.infer<typeof servicenowGetVIPTicketsParamsSchema>;

export const servicenowGetVIPTicketsOutputSchema = z.object({
  success: z.boolean().describe("Whether the query was successful"),
  records: z
    .array(
      z.object({
        ticketType: z.string().describe("Whether this record is an incident or a SCTASK").optional(),
        number: z.string().describe("The ticket number").optional(),
        ritmNumber: z
          .string()
          .describe("The number of the parent Requested Item (RITM), if this is a SCTASK")
          .optional(),
        vipUser: z.string().describe("The name of the VIP caller or requester associated with this ticket").optional(),
        assignee: z.string().describe("The name of the person assigned to the ticket").optional(),
        assignmentGroup: z.string().describe("The name of the group assigned to the ticket").optional(),
        shortDescription: z.string().describe("The short description of the ticket").optional(),
        description: z.string().describe("The full description of the ticket").optional(),
        state: z.string().describe("The current state of the ticket").optional(),
        openedAt: z.string().describe("The date and time the ticket was opened").optional(),
        updatedAt: z.string().describe("The date and time the ticket was last updated").optional(),
        closedAt: z.string().describe("The date and time the ticket was closed or completed, if applicable").optional(),
        workNotes: z.string().describe("Internal work notes on the ticket").optional(),
        comments: z.string().describe("Additional (customer-visible) comments on the ticket").optional(),
        timeToClosureMinutes: z.coerce
          .number()
          .describe("Minutes elapsed from opening to final closure, calculated from openedAt and closedAt")
          .optional(),
        extraFields: z
          .object({})
          .catchall(z.any())
          .describe("Values for any fields requested via the additionalFields parameter, keyed by field name")
          .optional(),
      }),
    )
    .describe("The VIP ticket records matching the query")
    .optional(),
  error: z.string().describe("Error message if the query failed").optional(),
});

export type servicenowGetVIPTicketsOutputType = z.infer<typeof servicenowGetVIPTicketsOutputSchema>;
export type servicenowGetVIPTicketsFunction = ActionFunction<
  servicenowGetVIPTicketsParamsType,
  AuthParamsType,
  servicenowGetVIPTicketsOutputType
>;
