# TaskFlow Frontend - API Setup Guide

## 🔧 Connecting to Your .NET API

### Step 1: Update API URL

Open `src/lib/api.ts` and update the `API_BASE_URL`:

```typescript
const API_BASE_URL = "http://localhost:5000/api"; // Change to your API URL
```

**Common URLs:**
- Local development: `http://localhost:5000/api` or `https://localhost:7000/api`
- Production: `https://your-domain.com/api`

### Step 2: Configure CORS in Your .NET API

Your API already has CORS configured for `localhost:3000`. Update it to match your frontend URL:

```csharp
// In Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
    policy =>
    {
        policy.WithOrigins(
            "http://localhost:5173", // Vite default port
            "http://localhost:3000", // Already configured
            "https://your-production-domain.com" // Add production URL
        )
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});
```

### Step 3: Verify API Endpoints

The frontend expects these endpoints:

**Auth:**
- `POST /Auth/login` - Login user
- `POST /Auth/register` - Register new user

**Projects:**
- `GET /Project` - Get all projects
- `GET /Project/{id}` - Get project by ID
- `POST /Project` - Create project
- `PUT /Project/{id}` - Update project
- `DELETE /Project/{id}` - Delete project

**Work Items:**
- `GET /WorkItem` - Get all work items
- `GET /WorkItem/{id}` - Get work item by ID
- `GET /WorkItem/project/{projectId}` - Get work items by project
- `POST /WorkItem` - Create work item
- `PUT /WorkItem/{id}` - Update work item
- `DELETE /WorkItem/{id}` - Delete work item

**User:**
- `GET /User/me` - Get current user profile
- `PUT /User/profile` - Update user profile

### Step 4: Test the Connection

1. Start your .NET API
2. Start the React frontend: `npm run dev`
3. Navigate to `/auth` and try to register/login
4. Check browser console for any CORS or network errors

## 🔒 Important Security Notes

### Firebase Admin SDK
**CRITICAL:** Your Firebase admin service account key is publicly visible in your repository!

**Immediate Actions Required:**
1. Go to Firebase Console → Project Settings → Service Accounts
2. Generate a new private key
3. Delete the old key from Firebase
4. Remove `tms-project-ecf1f-firebase-adminsdk-fbsvc-e3e67c3414.json` from Git history:
   ```bash
   git filter-branch --force --index-filter \
   "git rm --cached --ignore-unmatch tms-project-ecf1f-firebase-adminsdk-fbsvc-e3e67c3414.json" \
   --prune-empty --tag-name-filter cat -- --all
   ```
5. Add to `.gitignore`:
   ```
   *firebase-adminsdk*.json
   ```
6. Store the new key securely (use User Secrets or environment variables)

## 📝 Expected Data Models

### Login Request
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Register Request
```json
{
  "username": "johndoe",
  "email": "user@example.com",
  "password": "password123"
}
```

### Project Model
```json
{
  "id": "guid",
  "name": "Project Name",
  "description": "Project description",
  "status": "Active",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

### Work Item Model
```json
{
  "id": "guid",
  "title": "Task title",
  "description": "Task description",
  "status": "ToDo | InProgress | Completed",
  "priority": "Low | Medium | High",
  "projectId": "guid",
  "assignedTo": "user-id",
  "dueDate": "2025-01-01T00:00:00Z",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

## 🐛 Troubleshooting

### CORS Errors
- Verify your API CORS policy includes the frontend URL
- Check that `AllowAnyHeader()` and `AllowAnyMethod()` are configured
- Ensure `app.UseCors(MyAllowSpecificOrigins)` is called before `app.UseAuthorization()`

### 401 Unauthorized
- JWT token might be expired
- Check token is being sent in `Authorization: Bearer {token}` header
- Verify JWT configuration in your .NET API matches token generation

### Network Errors
- Confirm API is running and accessible
- Check API URL in `src/lib/api.ts`
- Verify firewall/network settings allow connection

### Empty Responses
- Check that endpoints return proper JSON
- Verify model property names match (case-sensitive)
- Check for serialization issues in .NET API
