// tests/RegistroUsuario/cp06-requisitos-contrasena.spec.ts
import { test, expect } from "@playwright/test";

test("CP06 - Rechazo de contraseñas que no cumplen requisitos de seguridad", async ({ page }) => {
  // 1. Abrir el sitio web
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2. Ir a "Register"
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  const timestamp = Date.now();
  
  // 3. Completar todos los campos con contraseñas inválidas
  // Requisitos: • Mínimo 6 caracteres • Al menos 1 mayúscula • Al menos 1 minúscula • Al menos 1 símbolo
  
  console.log("Probando contraseñas inválidas...");
  
  const invalidPasswords = [
    { pwd: "abc", reason: "Muy corta (menos de 6 caracteres)" },
    { pwd: "abcdef", reason: "Sin mayúscula, sin número, sin símbolo" },
    { pwd: "abcdef1", reason: "Sin mayúscula, sin símbolo" },
    { pwd: "ABCDEF1.", reason: "Sin minúscula" },
    { pwd: "Abcdef.", reason: "Sin número" },
    { pwd: "Abcdef1", reason: "Sin símbolo" },
  ];

  for (const { pwd, reason } of invalidPasswords) {
    console.log(`\nProbando: "${pwd}" - ${reason}`);
    
    await page.fill("#username", `user${timestamp}_${invalidPasswords.indexOf({ pwd, reason })}`);
    await page.fill("#firstName", "Carlos");
    await page.fill("#lastName", "Ruiz");
    await page.fill("#password", pwd);
    await page.fill("#confirmPassword", pwd);

    const registerBtn = page.locator('button:has-text("Register")');
    
    // Verificar si el botón se habilita
    await page.waitForTimeout(500);
    const isEnabled = await registerBtn.isEnabled();
    
    if (isEnabled) {
      console.log("  Botón habilitado, intentando registrar...");
      await registerBtn.click();
      
      await page.waitForTimeout(2000);
      const result = page.locator(".result");
      const isVisible = await result.isVisible().catch(() => false);
      
      if (isVisible) {
        const mensaje = await result.textContent();
        console.log("  Respuesta:", mensaje?.trim());
        
        // El sistema NO debe mostrar éxito con contraseña inválida
        expect(mensaje).not.toContain("Registration is successful");
      } else {
        console.log("  ✓ No se mostró mensaje de éxito");
      }
    } else {
      console.log("  ✓ Botón deshabilitado (correcto)");
    }
    
    // Recargar para siguiente prueba
    if (invalidPasswords.indexOf({ pwd, reason }) < invalidPasswords.length - 1) {
      await page.click('text=Register');
      await page.waitForSelector("#username", { timeout: 5000 });
    }
  }

  // 4. Intentar registrar con contraseña VÁLIDA
  console.log("\n\nProbando con contraseña VÁLIDA...");
  
  await page.goto("https://buggy.justtestit.org/");
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  await page.fill("#username", `validuser${timestamp}`);
  await page.fill("#firstName", "Carlos");
  await page.fill("#lastName", "Ruiz");
  await page.fill("#password", "ValidPass1.");
  await page.fill("#confirmPassword", "ValidPass1.");

  await page.click('button:has-text("Register")');

  const result = page.locator(".result");
  await expect(result).toBeVisible({ timeout: 15000 });
  
  const mensaje = await result.textContent();
  console.log("Mensaje final:", mensaje?.trim());
  
  // Con contraseña válida, debe registrarse exitosamente
  await expect(result).toHaveText("Registration is successful");
  console.log("✓ Registro exitoso con contraseña válida");
});