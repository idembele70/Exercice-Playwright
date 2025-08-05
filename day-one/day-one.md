Très bonne idée pour t’entraîner à consolider ton niveau **intermédiaire à senior** en Playwright avec TypeScript ! Voici :

---

## 🎯 **5 questions à choix multiple (QCM) – Playwright**

**Q1.** Quelle est la meilleure pratique pour rendre les tests Playwright plus robustes face aux changements de l’UI ?
A. Utiliser `waitForTimeout()` pour laisser le temps au DOM de se charger
B. Utiliser des `data-testid` comme sélecteurs dans les tests
C. Utiliser des sélecteurs CSS complexes
D. Cliquer sur des éléments dès qu'ils apparaissent, sans attendre

---

**Q2.** Quelle différence principale entre `page.locator()` et `page.$()` en Playwright ?
A. `page.locator()` retourne immédiatement un élément, `page.$()` attend le rendu complet
B. `page.locator()` crée une *handle* réutilisable et optimisée, `page.$()` fait une recherche immédiate
C. `page.locator()` est déprécié, `page.$()` est recommandé
D. Il n’y a aucune différence entre les deux

---

**Q3.** Quel est l’effet de la configuration `use: { headless: false }` dans `playwright.config.ts` ?
A. Les tests ne démarrent que si l’interface graphique est détectée
B. Le navigateur s’ouvre avec une UI visible pendant les tests
C. Cela permet d'utiliser des navigateurs mobiles uniquement
D. Cela réduit le temps d'exécution des tests

---

**Q4.** Quel est le rôle de `test.describe.parallel()` dans un fichier de test Playwright ?
A. Exécuter tous les tests dans un seul thread pour éviter les conflits
B. Lancer les tests dans un ordre défini
C. Lancer les tests en parallèle, chacun dans un worker isolé
D. S'assurer que les tests ne partagent pas de données

---

**Q5.** Quelle option permet d’intercepter une requête API avec Playwright ?
A. `page.route()`
B. `page.waitForResponse()`
C. `page.mockRequest()`
D. `test.mockApi()`

---

## 💻 **5 exercices de codage – Playwright avec TypeScript**

### **Exo 1.**

Écris un test Playwright (en TypeScript) qui :

* Accède à la page [https://example.com](https://example.com)
* Clique sur un bouton contenant le texte **"Sign up"**
* Vérifie que l’URL contient **`/register`**

---

### **Exo 2.**

Écris une fonction utilitaire TypeScript qui utilise `page.route()` pour intercepter les requêtes vers `/api/user` et renvoyer une réponse mockée `{ id: 1, name: "Ibrahim" }`.
Utilise-la dans un test.

---

### **Exo 3.**

Crée un test qui :

* Charge une page avec un formulaire de connexion
* Remplit les champs `email` et `password`
* Soumet le formulaire
* Vérifie qu’un message "Welcome back" s'affiche ensuite

> (Tu peux simuler la présence de ces éléments, pas besoin de site réel.)

---

### **Exo 4.**

Refactore ce snippet Playwright en code plus maintenable et plus “senior” :

```ts
await page.click('button');
await page.fill('input[name="email"]', 'test@example.com');
await page.fill('input[name="password"]', 'password123');
await page.click('text=Submit');
```

---

### **Exo 5.**

Crée un test avec un `beforeEach` et `afterEach` pour :

* Lancer un navigateur en mode headless
* Aller sur une page fictive
* Fermer correctement le navigateur à la fin
  Inclure au moins un test simple qui s’exécute dans ce contexte.

---

Quand tu es prêt, envoie-moi tes **réponses** ou ton **code** pour correction et feedback version **senior** ✅


============
CORRIGÉ 
============
Merci pour ton envoi ! Voici la **correction complète** de tes réponses, avec explications, bonnes pratiques **“senior”** et retours sur le code 💡

---

## ✅ **QCM – Correction**

| Question | Ta réponse | Correction | Explication                                                                                                                                                                        |
| -------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1       | ✅ **B**    | ✅ **B**    | Bonne réponse ! Utiliser `data-testid` rend les tests plus robustes aux changements d’UI.                                                                                          |
| Q2       | ❌ **A**    | ✅ **B**    | `page.locator()` crée une référence paresseuse réévaluable à l’élément (plus robuste et performant), alors que `page.$()` effectue une recherche immédiate (souvent moins fiable). |
| Q3       | ✅ **B**    | ✅ **B**    | Exact. L’option `headless: false` permet d’afficher le navigateur visuellement.                                                                                                    |
| Q4       | ✅ **C**    | ✅ **C**    | Correct ! `test.describe.parallel()` exécute les tests enfants en parallèle.                                                                                                       |
| Q5       | ✅ **B**    | ❌ **A**    | `page.route()` permet d’intercepter ou mocker une requête. `waitForResponse()` ne fait qu'attendre une réponse, sans interception.                                                 |

### 🔍 Score : 3/5

### 👉 Recommandation :

* Revois bien les **différences entre `locator()` et `$()`** (fondamentales)
* Revois l’utilisation de `page.route()` pour l’interception réseau.

---

## 💻 **Correction des exercices de codage**

---

### **Exo 1 — test de redirection**

```ts
import { expect, test } from '@playwright/test';

test('It should open "Sign up" page', async ({ page }) => {
  await page.goto('https://example.com');
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page).toHaveURL(/.*\/register/); // ✅ regex pour robustesse
});
```

✅ **Très bien** !
✔ Bonne pratique : usage de `getByRole` avec `name`
⚠ Petite amélioration possible : `toHaveURL(/\/register$/)` pour matcher plus souplement

---

### **Exo 2 — interception API avec `route()`**

**Problèmes relevés :**

* `body` doit être stringifié (`JSON.stringify(body)`)
* `page.waitForResponse()` n’est pas utilisé correctement (il attend une **réponse**, pas son contenu)
* `page.goto(url)` ne déclenche pas toujours la requête `/api/user` (la page ne va pas forcément faire une requête vers elle-même)

✅ **Correction senior :**

```ts
import { test, expect } from '@playwright/test';

test('It should intercept /api/user and return mocked data', async ({ page }) => {
  await page.route('**/api/user', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ id: 1, name: 'Ibrahim' }),
    });
  });

  await page.goto('https://example.com');

  // Simuler une requête déclenchée par le front-end (ex: via fetch)
  const response = await page.evaluate(async () => {
    const res = await fetch('/api/user');
    return res.json();
  });

  expect(response).toEqual({ id: 1, name: 'Ibrahim' });
});
```

---

### **Exo 3 — test de login**

✅ **Excellent test, très proche d’un test réel en production**
✔ Bonne structuration
✔ Bonne couverture du comportement utilisateur

### ⭐ Suggestions senior :

* `await emailField.fill(email)` manque dans ton code (tu as juste `emailField.fill(email)` sans `await`)
* Pour plus de robustesse, attendre que le message soit attaché au DOM avec `toHaveText()` ou `toContainText()` si c’est dynamique

---

### **Exo 4 — Refactoring**

Ton refactoring est très bien fait !

✅ Points positifs :

* Tu as remplacé les sélecteurs bruts par `getByRole` et `locator`, c’est exactement ce qu’il faut faire
* Tu as donné des noms explicites aux variables
* Bonne lisibilité

### ✅ Code "senior" validé

✨ Pour aller plus loin : tu pourrais encapsuler ce comportement dans une **Page Object** `LoginPage.ts` pour réutiliser l’action `login(email, password)` dans d'autres tests.

---

### **Exo 5 — `beforeEach` et `afterEach`**

Ton code contient des erreurs critiques :

❌ `beforeEach` est `async`, donc il faut **mettre `async`** et `await` correctement
❌ Tu déclares `page` sans `let` ni `const`
❌ Tu essayes d’utiliser `page` dans `beforeEach`, mais ce n’est pas un `fixture` partagé comme ça dans Playwright.
❌ `browser.close()` dans `afterEach` **ferme tout**, ce qui n’est pas idéal — mieux vaut **fermer le contexte ou la page**

### ✅ Correction senior :

```ts
import { test, expect, BrowserContext, Page } from '@playwright/test';

let context: BrowserContext;
let page: Page;

test.describe('Navigate and close', () => {
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext({ headless: true });
    page = await context.newPage();
  });

  test.afterEach(async () => {
    await context.close();
  });

  test('It should go to "Example.com"', async () => {
    await page.goto('https://www.example.com/');
    const heading = page.getByRole('heading', { name: 'Example Domain' });
    await expect(heading).toBeVisible();
  });
});
```

---

## 🔚 **Résumé & Feedback général**

### ✅ Ce que tu maîtrises très bien :

* Les `locator` propres et explicites ✅
* La logique utilisateur réelle (remplir un form, click, vérifier) ✅
* La structure des tests (test.describe, test.beforeEach, etc.) ✅
* Les bonnes intentions dans la gestion réseau / mocking ✅

### 🧠 Points à consolider :

* Bien comprendre les **différences API `locator()` vs `$()`**
* Bien manipuler **interception réseau `route()` + JSON.stringify**
* Mieux gérer les **contexts / pages** dans les hooks `beforeEach/afterEach`

---

Souhaites-tu que je te prépare une **série 2** de 10 autres questions (QCM + exos avancés), avec cette fois :

* API REST ?
* Tests d’authentification persistée ?
* Mocks conditionnels ?
* Page Objects ?

Tu me dis et je te prépare ça 💪
