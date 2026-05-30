require 'sinatra'

set :port, 4567
set :bind, '0.0.0.0'
set :public_folder, __dir__

get '/' do
  send_file File.join(settings.public_folder, 'index.html')
end
