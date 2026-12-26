FROM node:22-alpine
EXPOSE 3001
WORKDIR /usr/app
# Some dependencies are compiled during install
RUN apk add --no-cache python3 make g++
COPY package.json .
COPY yarn.lock .
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn run build
ENTRYPOINT ["yarn"]
CMD ["run", "start"]
