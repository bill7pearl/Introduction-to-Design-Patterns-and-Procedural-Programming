# Reflection Report: Design Patterns and Procedural Programming

## Design Pattern Selected: Module Pattern

### Challenges During Refactoring

The primary challenge was transitioning from global state management to encapsulated state within a closure. In the procedural version, the cart and totalPrice were global variables accessible and modifiable from anywhere, which created coupling and made the code vulnerable to unexpected modifications. During refactoring, I had to restructure the code to prevent direct access to internal state while maintaining functionality through a public interface.

Another challenge was deciding which methods to expose publicly. The Module pattern requires careful planning of the public API to ensure all necessary operations are available without exposing implementation details. Additionally, implementing input validation required careful consideration of error handling mechanisms that fit the new encapsulated structure.

### How Design Pattern Improved the Code

The Module pattern dramatically improved code maintainability by creating a clear separation between public and private concerns. The private variables (`cart`, `totalPrice`) and helper functions are now protected from accidental or malicious modification. This reduces bugs and makes code refactoring safer.

The pattern also enhanced scalability. Adding new methods (like `updateQuantity`, `getItem`, `getItems`) became seamless without affecting existing functionality. The encapsulation ensures that future modifications to internal implementation won't break external code depending on the public interface.

Error handling and data protection improved significantly. The Module pattern allows returning copies of private data (e.g., `getItems()` returns a deep copy) rather than references, preventing external code from corrupting internal state. Additionally, I added validation functions to catch errors early.

### When to Choose Design Patterns Over Procedural Code

Design patterns are superior to procedural code when:

1. **Complexity increases**: As applications grow, procedural code becomes difficult to navigate. Patterns provide structure.
2. **State needs protection**: When internal state requires integrity guarantees, encapsulation patterns like Module or Singleton are essential.
3. **Code reusability**: Patterns make it easier to extend and reuse code across projects.
4. **Team collaboration**: Patterns provide familiar structures that facilitate communication among developers.
5. **Long-term maintenance**: Patterns reduce technical debt and make future modifications safer and cheaper.

For simple scripts or one-off tasks, procedural code remains sufficient. However, any application intended to grow or be maintained should employ appropriate design patterns from the outset.
