FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
ENV NUGET_XMLDOC_MODE=skip
ENV DOTNET_NUGET_SIGNATURE_VERIFICATION=false
ENV DOTNET_CLI_TELEMETRY_OPTOUT=1
COPY *.csproj ./
RUN dotnet restore --disable-parallel
COPY . ./
RUN dotnet publish -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "SAMS.Api.dll"]