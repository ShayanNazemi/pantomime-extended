FROM node:16-alpine
EXPOSE 3000
WORKDIR /usr/app
# Some dependencies are compiled during install
RUN apk add --no-cache python3 make g++
COPY package.json .
COPY yarn.lock .
RUN yarn install --frozen-lockfile
COPY . .
ENTRYPOINT ["yarn"]
CMD ["run", "start"]
