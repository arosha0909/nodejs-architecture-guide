# Contributing Guide

Thank you for your interest in contributing to the Node.js Complete Architecture Guide!

## Table of Contents
1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)

---

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect differing viewpoints and experiences

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm or yarn
- Git
- TypeScript knowledge

### Setup

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR_USERNAME/nodejs-complete-guide.git
cd nodejs-complete-guide

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/nodejs-complete-guide.git

# Install dependencies
npm install

# Create a branch
git checkout -b feature/your-feature-name
```

---

## Development Workflow

### 1. Keep Your Fork Updated

```bash
git fetch upstream
git checkout main
git merge upstream/main
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes

- Write clean, readable code
- Follow the coding standards
- Add tests for new features
- Update documentation

### 4. Test Your Changes

```bash
# Run tests
npm test

# Check linting
npm run lint

# Format code
npm run format

# Build project
npm run build
```

### 5. Commit Your Changes

```bash
git add .
git commit -m "feat: add new feature"
```

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 7. Create Pull Request

- Go to GitHub and create a pull request
- Fill in the PR template
- Link related issues
- Wait for review

---

## Coding Standards

### TypeScript

```typescript
// ✅ Good: Use explicit types
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

// ❌ Bad: Avoid 'any'
function calculateTotal(price: any, quantity: any) {
  return price * quantity;
}
```

### Naming Conventions

```typescript
// Classes: PascalCase
class UserService {}

// Functions/Variables: camelCase
const getUserById = () => {};
const userName = 'John';

// Constants: UPPER_SNAKE_CASE
const MAX_RETRY_COUNT = 3;

// Interfaces: PascalCase with 'I' prefix (optional)
interface IUser {}
// or
interface User {}

// Types: PascalCase
type UserRole = 'admin' | 'user';
```

### File Structure

```
src/
├── controllers/     # PascalCase: UserController.ts
├── services/        # PascalCase: UserService.ts
├── repositories/    # PascalCase: UserRepository.ts
├── models/          # PascalCase: User.ts
├── middleware/      # kebab-case: error-handler.ts
├── utils/           # kebab-case: async-handler.ts
└── examples/        # kebab-case: event-loop.ts
```

### Code Style

```typescript
// Use async/await over promises
async function fetchData() {
  try {
    const data = await getData();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}

// Use arrow functions for callbacks
const numbers = [1, 2, 3].map((n) => n * 2);

// Use template literals
const message = `Hello, ${name}!`;

// Use destructuring
const { id, name } = user;

// Use optional chaining
const email = user?.profile?.email;
```

### Comments

```typescript
/**
 * Fetches user by ID from the database
 * @param id - User ID
 * @returns User object or null if not found
 * @throws {AppError} If database connection fails
 */
async function getUserById(id: number): Promise<User | null> {
  // Implementation
}

// Use comments to explain WHY, not WHAT
// ✅ Good
// Retry 3 times because API is occasionally flaky
const maxRetries = 3;

// ❌ Bad
// Set maxRetries to 3
const maxRetries = 3;
```

---

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(auth): add JWT authentication

Implement JWT-based authentication with refresh tokens.
Includes middleware for protected routes.

Closes #123

---

fix(user): resolve email validation bug

Email validation was failing for addresses with plus signs.
Updated regex pattern to handle all valid email formats.

---

docs(readme): update installation instructions

Added troubleshooting section and clarified prerequisites.
```

---

## Pull Request Process

### PR Checklist

- [ ] Code follows the style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] No linting errors
- [ ] Branch is up to date with main

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe how you tested your changes

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Closes #123
```

### Review Process

1. Automated checks must pass
2. At least one approval required
3. Address review comments
4. Squash commits if needed
5. Maintainer will merge

---

## Documentation

### When to Update Docs

- Adding new features
- Changing existing behavior
- Adding new examples
- Fixing errors in docs

### Documentation Style

- Use clear, concise language
- Include code examples
- Add diagrams where helpful
- Keep formatting consistent

---

## Testing

### Test Requirements

- Unit tests for new functions
- Integration tests for API endpoints
- Maintain >80% code coverage
- All tests must pass

### Writing Tests

```typescript
describe('Feature Name', () => {
  describe('specific functionality', () => {
    it('should do something specific', () => {
      // Arrange
      const input = 'test';
      
      // Act
      const result = doSomething(input);
      
      // Assert
      expect(result).toBe('expected');
    });
  });
});
```

---

## Questions?

- Open an issue for bugs
- Start a discussion for questions
- Join our community chat

---

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

Thank you for contributing! 🎉
