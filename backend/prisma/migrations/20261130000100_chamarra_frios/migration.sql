INSERT INTO "Parametro" ("categoria", "texto", "orden", "activo")
SELECT 'uniforme', 'Chamarra de fríos limpia', 100, true
WHERE NOT EXISTS (
  SELECT 1 FROM "Parametro"
  WHERE "categoria" = 'uniforme' AND "texto" = 'Chamarra de fríos limpia'
);
