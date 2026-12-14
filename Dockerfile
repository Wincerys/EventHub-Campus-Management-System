# syntax=docker/dockerfile:1

# ---- Stage 1: build (backend + frontend via frontend-maven-plugin) ----
FROM eclipse-temurin:17-jdk AS build
WORKDIR /app

# Resolve Maven dependencies first so they are cached between source changes
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw -B -q dependency:go-offline

COPY frontend/ frontend/
COPY src/ src/
RUN ./mvnw -B package -DskipTests

# ---- Stage 2: runtime (JRE only, non-root) ----
FROM eclipse-temurin:17-jre
WORKDIR /app

RUN useradd --system --create-home app \
 && mkdir -p /app/uploads \
 && chown app:app /app/uploads
USER app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
